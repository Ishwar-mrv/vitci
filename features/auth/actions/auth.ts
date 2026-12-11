"use server";

import crypto from "node:crypto";
import { cookies } from "next/headers";
import { createAdminSupabaseClient, createServerSupabaseClient } from "@/lib/supabase-server";
import { redirect } from "next/navigation";
import {
  generateSixDigitOtp,
  getClientIp,
  getHmacSecret,
  getTextBeeConfig,
  isRateLimited,
  requireAuthenticatedUser,
} from "@/lib/require-admin";

const OTP_COOKIE_NAME = "vit_phone_otp";

function signOtpToken(payload: { phone: string; otpHash: string; exp: number; attempts: number }): string {
  const secret = getHmacSecret();
  const data = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(data).digest("base64url");
  return `${data}.${sig}`;
}

function verifyOtpToken(
  token: string
): { phone: string; otpHash: string; exp: number; attempts: number } | null {
  try {
    const [data, sig] = token.split(".");
    if (!data || !sig) return null;
    const expectedSig = crypto.createHmac("sha256", getHmacSecret()).update(data).digest("base64url");
    const sigBuf = Buffer.from(sig, "utf8");
    const expBuf = Buffer.from(expectedSig, "utf8");
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return null;
    }
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    if (!parsed?.phone || !parsed?.otpHash || typeof parsed?.exp !== "number") return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function signOut() {
  const supabase = await createServerSupabaseClient();
  await supabase.auth.signOut();
  redirect("/");
}

// ✅ Check if phone already exists before signup (rate-limited)
export async function checkAccountExists(_email: string, phone: string) {
  try {
    const ip = await getClientIp();
    if (isRateLimited(`acct-check:ip:${ip}`, 15, 10 * 60 * 1000)) {
      return { exists: false };
    }

    const adminClient = createAdminSupabaseClient();

    // Check phone in profiles table
    const sanitizedPhone = phone.trim().replace(/\D/g, "");
    if (sanitizedPhone.length === 10) {
      const { data: profileWithPhone } = await adminClient
        .from("profiles")
        .select("id")
        .eq("phone", sanitizedPhone)
        .maybeSingle();

      if (profileWithPhone) {
        return { exists: true, field: "phone", message: "This mobile number is already registered. Please log in." };
      }
    }

    return { exists: false };
  } catch (e: any) {
    console.error("checkAccountExists error:", e);
    return { exists: false }; // fail-open: allow signup to proceed
  }
}

// 📱 Send password reset OTP via TextBee SMS Gateway
export async function sendPasswordResetOTP(phone: string) {
  const sanitizedPhone = phone.trim().replace(/\D/g, "");
  
  if (sanitizedPhone.length !== 10) {
    return { error: "Please enter a valid 10-digit mobile number." };
  }

  const ip = await getClientIp();
  if (
    isRateLimited(`pwd-reset-send:ip:${ip}`, 5, 10 * 60 * 1000) ||
    isRateLimited(`pwd-reset-send:phone:${sanitizedPhone}`, 3, 10 * 60 * 1000)
  ) {
    return { error: "Too many OTP requests. Please wait a few minutes before retrying." };
  }

  const textBee = getTextBeeConfig();
  if (!textBee) {
    return { error: "SMS gateway is not configured." };
  }

  const adminClient = createAdminSupabaseClient();

  // 1. Verify if the phone number exists in admissions
  const { data: admission, error: fetchError } = await adminClient
    .from("admissions")
    .select("email")
    .eq("phone", sanitizedPhone)
    .limit(1);

  if (fetchError || !admission || admission.length === 0) {
    return { error: "This mobile number is not registered with any student profile." };
  }

  const email = admission[0].email;

  // 2. Generate a 6-digit numeric OTP using CSPRNG
  const otp = generateSixDigitOtp();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 minutes

  // 3. Save OTP in the database (clear old ones first)
  await adminClient
    .from("password_reset_otps")
    .delete()
    .eq("phone", sanitizedPhone);

  const { error: insertError } = await adminClient
    .from("password_reset_otps")
    .insert([
      {
        email,
        phone: sanitizedPhone,
        otp,
        expires_at: expiresAt,
      }
    ]);

  if (insertError) {
    console.error("OTP insert error:", insertError);
    return { error: "Failed to generate OTP. Please try again." };
  }

  // 4. Send SMS via TextBee API
  try {
    const textBeeUrl = `https://api.textbee.dev/api/v1/gateway/devices/${textBee.deviceId}/send-sms`;
    const response = await fetch(textBeeUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": textBee.apiKey,
      },
      body: JSON.stringify({
        recipients: [`+91${sanitizedPhone}`],
        message: `Vision IT Computer Institute: Your OTP for password reset is ${otp}. Valid for 10 minutes. Do not share with anyone.`,
      }),
    });

    if (!response.ok) {
      const resText = await response.text();
      console.error("TextBee response error:", resText);
      return { error: "Failed to send SMS. Please check network/device connectivity." };
    }

    return { success: true };
  } catch (err) {
    console.error("SMS sending exception:", err);
    return { error: "Failed to send SMS OTP. Please try again later." };
  }
}

// 🔐 Verify OTP and reset password securely
export async function verifyOTPAndResetPassword(
  phone: string,
  otp: string,
  newPassword: string
) {
  const sanitizedPhone = phone.trim().replace(/\D/g, "");
  const sanitizedOtp = otp.trim();

  if (sanitizedPhone.length !== 10) {
    return { error: "Invalid mobile number." };
  }

  if (sanitizedOtp.length !== 6) {
    return { error: "OTP must be exactly 6 digits." };
  }

  if (newPassword.length < 8) {
    return { error: "Password must be at least 8 characters long." };
  }

  const ip = await getClientIp();
  if (
    isRateLimited(`pwd-reset-verify:ip:${ip}`, 10, 10 * 60 * 1000) ||
    isRateLimited(`pwd-reset-verify:phone:${sanitizedPhone}`, 5, 10 * 60 * 1000)
  ) {
    return { error: "Too many failed attempts. Please request a new OTP." };
  }

  const supabase = await createServerSupabaseClient();

  // Call the secure Postgres RPC function
  const { data: isSuccess, error: rpcError } = await supabase.rpc(
    "verify_otp_and_reset_password",
    {
      user_phone: sanitizedPhone,
      user_otp: sanitizedOtp,
      new_password: newPassword,
    }
  );

  if (rpcError) {
    console.error("Reset password RPC error:", rpcError);
    return { error: "An error occurred during password reset. Please try again." };
  }

  if (!isSuccess) {
    return { error: "Invalid or expired OTP. Please request a new one." };
  }

  return { success: true };
}

// 📱 Verify OTP only (before password reset)
export async function verifyOTP(phone: string, otp: string) {
  const sanitizedPhone = phone.trim().replace(/\D/g, "");
  const sanitizedOtp = otp.trim();

  if (sanitizedPhone.length !== 10) {
    return { error: "Invalid mobile number." };
  }

  if (sanitizedOtp.length !== 6) {
    return { error: "OTP must be exactly 6 digits." };
  }

  const ip = await getClientIp();
  if (
    isRateLimited(`pwd-reset-verify:ip:${ip}`, 10, 10 * 60 * 1000) ||
    isRateLimited(`pwd-reset-verify:phone:${sanitizedPhone}`, 5, 10 * 60 * 1000)
  ) {
    return { error: "Too many failed attempts. Please request a new OTP." };
  }

  const supabase = await createServerSupabaseClient();

  const { data: isSuccess, error } = await supabase.rpc("verify_otp_only", {
    user_phone: sanitizedPhone,
    user_otp: sanitizedOtp,
  });

  if (error) {
    console.error("verify_otp_only RPC error:", error);
    return { error: "An error occurred during verification. Please try again." };
  }

  if (!isSuccess) {
    return { error: "Invalid or expired OTP. Please try again." };
  }

  return { success: true };
}

// 👤 Fetch the full authenticated user profile
export async function getUserProfile() {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return { error: "Not authenticated" };

    const { data: profile, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (error) throw error;
    return { success: true, profile };
  } catch (e: any) {
    console.error("Error fetching user profile:", e);
    return { error: e.message || "Failed to fetch profile" };
  }
}

// 👤 Update/complete user profile details
export async function updateUserProfile(profileData: {
  full_name: string;
  father_name: string;
  mother_name: string;
  dob: string;
  gender: string;
  category: string;
  qualification: string;
  phone: string;
  address: string;
  photo_url?: string;
  signature_url?: string;
  identity_proof_url?: string;
  aadhar_proof_url?: string;
  caste_proof_url?: string;
  forceComplete?: boolean; // true when called from OTP-verified path (first-time only)
}) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return { error: "Not authenticated" };

    // Fetch existing profile to preserve roll_number and check completion
    const { data: existingProfile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    // Check if all required fields are truly filled
    const fieldsComplete = !!(
      profileData.full_name?.trim() &&
      profileData.phone?.trim() &&
      profileData.father_name?.trim() &&
      profileData.mother_name?.trim() &&
      profileData.dob?.trim() &&
      profileData.gender?.trim() &&
      profileData.category?.trim() &&
      profileData.qualification?.trim() &&
      profileData.address?.trim() &&
      profileData.photo_url?.trim() &&
      profileData.signature_url?.trim() &&
      profileData.identity_proof_url?.trim() &&
      profileData.aadhar_proof_url?.trim()
    );

    // forceComplete=true means user went through OTP (first-time verify) — always mark complete
    const isComplete = profileData.forceComplete ? true : fieldsComplete;

    // Roll number is generated ONLY ONCE per account — when profile becomes complete for the first time
    let rollNumber = existingProfile?.roll_number || null;

    if (isComplete && !rollNumber) {
      const currentYear = new Date().getFullYear();
      const prefix = `VIT${currentYear}`;

      // Find the highest existing roll number for the current year
      const { data: latestProfiles } = await supabase
        .from("profiles")
        .select("roll_number")
        .like("roll_number", `${prefix}%`)
        .order("roll_number", { ascending: false })
        .limit(1);

      let nextNum = 1;
      if (latestProfiles && latestProfiles.length > 0) {
        const latestRoll = latestProfiles[0].roll_number;
        if (latestRoll) {
          const seqStr = latestRoll.replace(prefix, "");
          const seqNum = parseInt(seqStr, 10);
          if (!isNaN(seqNum)) {
            nextNum = seqNum + 1;
          }
        }
      }

      // Safe retry loop to handle race conditions during simultaneous registration
      let attempts = 0;
      while (!rollNumber && attempts < 10) {
        const nextSeq = String(nextNum + attempts).padStart(4, "0");
        const candidate = `${prefix}${nextSeq}`;

        const { data: existing } = await supabase
          .from("profiles")
          .select("id")
          .eq("roll_number", candidate)
          .maybeSingle();

        if (!existing) {
          rollNumber = candidate;
        }
        attempts++;
      }
    }

    const { revalidatePath } = await import("next/cache");

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: profileData.full_name || existingProfile?.full_name,
        father_name: profileData.father_name || null,
        mother_name: profileData.mother_name || null,
        dob: profileData.dob || null,
        gender: profileData.gender || null,
        category: profileData.category || null,
        qualification: profileData.qualification || null,
        phone: profileData.phone || null,
        address: profileData.address || null,
        photo_url: profileData.photo_url || existingProfile?.photo_url || null,
        signature_url: profileData.signature_url || existingProfile?.signature_url || null,
        identity_proof_url: profileData.identity_proof_url || existingProfile?.identity_proof_url || null,
        aadhar_proof_url: profileData.aadhar_proof_url || existingProfile?.aadhar_proof_url || null,
        caste_proof_url: profileData.caste_proof_url || existingProfile?.caste_proof_url || null,
        roll_number: rollNumber,
        is_profile_completed: isComplete,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (error) throw error;

    revalidatePath("/profile");
    revalidatePath("/dashboard");
    return { success: true, rollNumber, isComplete };
  } catch (e: any) {
    console.error("Error updating user profile:", e);
    return { error: e.message || "Failed to update profile" };
  }
}


// 📱 Server-generated Phone OTP via TextBee SMS Gateway (stored in HMAC-signed HttpOnly cookie)
export async function sendPhoneOtpSms(phone: string) {
  const sanitizedPhone = phone.trim().replace(/\D/g, "");
  if (sanitizedPhone.length !== 10) {
    return { success: false, error: "Please enter a valid 10-digit mobile number." };
  }

  const ip = await getClientIp();
  if (
    isRateLimited(`phone-otp:ip:${ip}`, 6, 10 * 60 * 1000) ||
    isRateLimited(`phone-otp:phone:${sanitizedPhone}`, 3, 10 * 60 * 1000)
  ) {
    return { success: false, error: "Too many OTP requests. Please try again after a few minutes." };
  }

  const textBee = getTextBeeConfig();
  if (!textBee) {
    return { success: false, error: "SMS gateway is not configured." };
  }

  try {
    const otp = generateSixDigitOtp();
    const otpHash = crypto
      .createHmac("sha256", getHmacSecret())
      .update(`${sanitizedPhone}:${otp}`)
      .digest("hex");
    const token = signOtpToken({
      phone: sanitizedPhone,
      otpHash,
      exp: Date.now() + 10 * 60 * 1000,
      attempts: 0,
    });

    const textBeeUrl = `https://api.textbee.dev/api/v1/gateway/devices/${textBee.deviceId}/send-sms`;
    const response = await fetch(textBeeUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": textBee.apiKey,
      },
      body: JSON.stringify({
        recipients: [`+91${sanitizedPhone}`],
        message: `Vision IT Computer Institute: Your OTP for verification is ${otp}. Valid for 10 minutes. Do not share with anyone.`,
      }),
    });

    if (!response.ok) {
      const resText = await response.text();
      console.error("TextBee OTP response error:", resText);
      return { success: false, error: "Failed to send SMS OTP via TextBee." };
    }

    const cookieStore = await cookies();
    cookieStore.set(OTP_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 10,
      path: "/",
    });

    return { success: true };
  } catch (err: any) {
    console.error("SMS sending exception:", err);
    return { success: false, error: err.message || "Failed to send SMS." };
  }
}

export async function verifyPhoneOtpSms(phone: string, code: string) {
  const sanitizedPhone = phone.trim().replace(/\D/g, "");
  const sanitizedCode = code.trim();
  if (sanitizedPhone.length !== 10 || sanitizedCode.length !== 6) {
    return { success: false, error: "Invalid phone number or OTP." };
  }

  const cookieStore = await cookies();
  const raw = cookieStore.get(OTP_COOKIE_NAME)?.value;
  if (!raw) {
    return { success: false, error: "OTP session expired. Please request a new OTP." };
  }

  const payload = verifyOtpToken(raw);
  if (!payload || payload.phone !== sanitizedPhone || Date.now() > payload.exp) {
    cookieStore.delete(OTP_COOKIE_NAME);
    return { success: false, error: "OTP expired or invalid. Please request a new OTP." };
  }

  if (payload.attempts >= 5) {
    cookieStore.delete(OTP_COOKIE_NAME);
    return { success: false, error: "Too many failed attempts. Please request a new OTP." };
  }

  const expectedHash = crypto
    .createHmac("sha256", getHmacSecret())
    .update(`${sanitizedPhone}:${sanitizedCode}`)
    .digest("hex");
  const actualBuf = Buffer.from(payload.otpHash, "utf8");
  const expectedBuf = Buffer.from(expectedHash, "utf8");

  if (actualBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(actualBuf, expectedBuf)) {
    const nextToken = signOtpToken({
      ...payload,
      attempts: payload.attempts + 1,
    });
    cookieStore.set(OTP_COOKIE_NAME, nextToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: Math.max(1, Math.floor((payload.exp - Date.now()) / 1000)),
      path: "/",
    });
    return { success: false, error: "Incorrect OTP. Please check the code sent to your mobile." };
  }

  cookieStore.delete(OTP_COOKIE_NAME);
  return { success: true };
}

// 📱 Send Registration Number to authenticated student's verified profile phone via TextBee
export async function sendRegistrationSms(phone: string, _studentName?: string, _regNumber?: string) {
  const sanitizedPhone = phone.trim().replace(/\D/g, "");
  if (sanitizedPhone.length !== 10) {
    return { success: false, error: "Please enter a valid 10-digit mobile number." };
  }

  let authCtx;
  try {
    authCtx = await requireAuthenticatedUser();
  } catch {
    return { success: false, error: "Unauthorized" };
  }

  if (isRateLimited(`reg-sms:user:${authCtx.user.id}`, 3, 15 * 60 * 1000)) {
    return { success: false, error: "SMS rate limit exceeded." };
  }

  const textBee = getTextBeeConfig();
  if (!textBee) {
    return { success: false, error: "SMS gateway is not configured." };
  }

  const { data: profile } = await authCtx.supabase
    .from("profiles")
    .select("full_name, roll_number, phone")
    .eq("id", authCtx.user.id)
    .single();

  if (!profile?.roll_number) {
    return { success: false, error: "Registration number not found on profile." };
  }

  const targetPhone = (profile.phone || sanitizedPhone).replace(/\D/g, "").slice(-10);
  if (targetPhone.length !== 10) {
    return { success: false, error: "Invalid profile mobile number." };
  }

  try {
    const textBeeUrl = `https://api.textbee.dev/api/v1/gateway/devices/${textBee.deviceId}/send-sms`;
    const message = `Dear ${profile.full_name || "Student"}, your Student Profile is successfully verified. Your Registration Number is ${profile.roll_number}. Thank you, Vision IT Computer Institute.`;

    const response = await fetch(textBeeUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": textBee.apiKey,
      },
      body: JSON.stringify({
        recipients: [`+91${targetPhone}`],
        message: message,
      }),
    });

    if (!response.ok) {
      const resText = await response.text();
      console.error("TextBee Registration response error:", resText);
      return { success: false, error: "Failed to send registration SMS via TextBee." };
    }

    return { success: true };
  } catch (err: any) {
    console.error("SMS sending exception:", err);
    return { success: false, error: err.message || "Failed to send SMS." };
  }
}

// 👤 Sync profile data from institute students table if exists
export async function syncProfileFromStudent() {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user || !user.email) return { error: "Not authenticated" };

    // 1. Fetch current profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (profile && profile.roll_number) {
      // Profile already has a roll number, no need to sync
      return { success: true, profile };
    }

    // 2. Search student in students table via admin client after session verification
    const adminClient = createAdminSupabaseClient();
    const emailToSearch = user.email.trim().toLowerCase();
    const { data: student } = await adminClient
      .from("students")
      .select("*")
      .ilike("email", emailToSearch)
      .maybeSingle();

    if (!student) {
      return { success: false, reason: "No student record found" };
    }

    // 3. Prepare updated data
    const serializedAddress = student.address ? JSON.stringify({
      village: student.address,
      post: "",
      district: "",
      state: "Chhattisgarh",
      pin: ""
    }) : null;

    const updatedData = {
      full_name: profile?.full_name || student.name,
      phone: profile?.phone || student.phone,
      father_name: profile?.father_name || student.father_name,
      mother_name: profile?.mother_name || student.mother_name,
      dob: profile?.dob || student.dob,
      gender: profile?.gender || student.gender,
      category: profile?.category || student.category,
      address: profile?.address || serializedAddress,
      qualification: profile?.qualification || student.education,
      photo_url: profile?.photo_url || student.photo_url,
      roll_number: profile?.roll_number || student.student_id,
      is_profile_completed: true,
    };

    // 4. Update the profile
    const { data: newProfile, error: updateError } = await supabase
      .from("profiles")
      .update(updatedData)
      .eq("id", user.id)
      .select()
      .single();

    if (updateError) throw updateError;

    const { revalidatePath } = await import("next/cache");
    revalidatePath("/profile");
    revalidatePath("/dashboard");

    return { success: true, profile: newProfile };
  } catch (err: any) {
    console.error("Error in syncProfileFromStudent:", err);
    return { error: err.message || "Failed to sync profile" };
  }
}


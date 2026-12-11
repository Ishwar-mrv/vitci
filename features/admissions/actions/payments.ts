"use server";

import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { requireAdmin, requireAuthenticatedUser } from "@/lib/require-admin";
import { createAdminSupabaseClient } from "@/lib/supabase-server";

export async function initiatePayment(admissionId: string, _clientAmount?: number) {
  try {
    const { supabase, user, profile } = await requireAuthenticatedUser();
    const isAdmin = profile?.role === "admin";

    const { data: admission, error: admError } = await supabase
      .from("admissions")
      .select("id, user_id, document_verified")
      .eq("id", admissionId)
      .single();

    if (admError || !admission) {
      return { error: "Admission record not found." };
    }

    if (!isAdmin && admission.user_id !== user.id) {
      return { error: "Unauthorized access" };
    }

    if (!admission.document_verified && !isAdmin) {
      return { error: "Documents must be verified by an administrator before fee checkout." };
    }

    const adminClient = createAdminSupabaseClient();

    // Check if payment already completed
    const { data: existingPayment } = await adminClient
      .from("admission_payments")
      .select("id")
      .eq("admission_id", admissionId)
      .eq("status", "completed")
      .maybeSingle();

    if (existingPayment) {
      return { error: "Payment already completed for this admission" };
    }

    // Fixed online admission fee is computed server-side (never trust client-supplied amount)
    const serverAmount = 0;
    const isFree = serverAmount === 0;
    const txId = isFree
      ? `FREE-${crypto.randomBytes(5).toString("hex").toUpperCase()}`
      : null;

    const { data: payment, error } = await adminClient
      .from("admission_payments")
      .insert({
        admission_id: admissionId,
        amount: serverAmount,
        status: isFree ? "completed" : "pending",
        payment_method: isFree ? "Free" : "SMEPay",
        transaction_id: txId,
      })
      .select()
      .single();

    if (error) {
      console.error("Initiating payment failed:", error);
      return { error: error.message };
    }

    if (isFree) {
      revalidatePath("/dashboard");
      return { success: true, redirectUrl: `/payment/status?paymentId=${payment.id}` };
    }

    return { success: true, redirectUrl: `/payment/gateway/${payment.id}` };
  } catch (e: unknown) {
    console.error("Payment initiation error:", e);
    return { error: e instanceof Error ? e.message : "Failed to initiate payment" };
  }
}

export async function processPaymentSimulation(paymentId: string, success: boolean) {
  try {
    await requireAdmin();
    const adminClient = createAdminSupabaseClient();

    const status = success ? "completed" : "failed";
    const transactionId = success
      ? `TXN-${crypto.randomBytes(5).toString("hex").toUpperCase()}`
      : null;

    const { data: payment, error } = await adminClient
      .from("admission_payments")
      .update({
        status,
        transaction_id: transactionId,
      })
      .eq("id", paymentId)
      .select()
      .single();

    if (error) {
      console.error("Updating payment failed:", error);
      return { error: error.message };
    }

    revalidatePath("/dashboard");
    return { success: true, payment };
  } catch (e: unknown) {
    console.error("Payment simulation error:", e);
    return { error: e instanceof Error ? e.message : "Failed to complete payment simulation" };
  }
}

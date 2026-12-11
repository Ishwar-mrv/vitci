"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/require-admin";

export async function updateAdmissionStatus(
    id: string,
    status: "approved" | "rejected"
) {
    try {
        const { supabase } = await requireAdmin();

        const { error } = await supabase
            .from("admissions")
            .update({ status })
            .eq("id", id);

        if (error) {
            return { error: error.message };
        }

        revalidatePath("/admin/admissions");

        return { success: true };
    } catch (e: unknown) {
        return { error: e instanceof Error ? e.message : "Unauthorized" };
    }
}

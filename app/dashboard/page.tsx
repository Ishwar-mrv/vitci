"use client";

import { useEffect } from "react";
import { getLearnAppUrl } from "@/lib/app-url";

export default function DashboardRedirectPage() {
  useEffect(() => {
    const target = `${getLearnAppUrl()}/dashboard`;
    window.location.replace(target);
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-900 text-white px-4">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-base font-medium text-slate-200">
          Opening Student Dashboard...
        </p>
        <p className="text-xs text-slate-400">
          Redirecting to Vision Learn app
        </p>
      </div>
    </main>
  );
}

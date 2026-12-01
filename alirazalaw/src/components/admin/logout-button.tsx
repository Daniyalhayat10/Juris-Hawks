"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const router = useRouter();
  async function onLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }
  return (
    <button
      onClick={onLogout}
      className="flex w-full items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs text-muted transition-colors hover:text-ink"
    >
      <LogOut size={14} /> Sign out
    </button>
  );
}

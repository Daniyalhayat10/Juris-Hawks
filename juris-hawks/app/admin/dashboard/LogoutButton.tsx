"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 rounded-full border border-ink-900/15 px-4 py-2.5 text-sm font-semibold hover:border-brass dark:border-parchment-200/15"
    >
      <LogOut size={15} /> Sign out
    </button>
  );
}

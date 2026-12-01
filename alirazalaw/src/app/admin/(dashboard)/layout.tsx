export const dynamic = "force-dynamic";

import Link from "next/link";
import { getSession } from "@/lib/auth";
import LogoutButton from "@/components/admin/logout-button";
import {
  LayoutDashboard,
  Scale,
  Users,
  Newspaper,
  MessageSquareQuote,
  Mail,
} from "lucide-react";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/practice-areas", label: "Practice Areas", icon: Scale },
  { href: "/admin/team", label: "Team", icon: Users },
  { href: "/admin/articles", label: "Insights", icon: Newspaper },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/messages", label: "Contact Messages", icon: Mail },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  return (
    <div className="flex min-h-screen bg-paper">
      <aside className="hidden w-64 shrink-0 border-r border-line bg-paper-deep sm:block">
        <div className="border-b border-line px-6 py-6">
          <div className="font-display text-xl">Ali Raza</div>
          <div className="font-sans text-[10px] uppercase tracking-[0.2em] text-oxblood">
            Chambers Admin
          </div>
        </div>
        <nav className="flex flex-col gap-1 p-4">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-paper hover:text-ink"
            >
              <item.icon size={16} />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto border-t border-line p-4">
          <div className="mb-2 px-1 text-xs text-muted">{session?.name}</div>
          <LogoutButton />
        </div>
      </aside>
      <main className="flex-1 px-6 py-8 sm:px-10">{children}</main>
    </div>
  );
}

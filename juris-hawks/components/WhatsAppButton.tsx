"use client";

import { MessageCircle } from "lucide-react";
import { firm } from "@/lib/data";

export function WhatsAppButton() {
  return (
    <a
      href={firm.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Juris Hawks on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:scale-105 hover:shadow-xl active:scale-95"
    >
      <MessageCircle size={20} className="shrink-0" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}

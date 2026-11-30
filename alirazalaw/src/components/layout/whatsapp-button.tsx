"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "923421000004"; // 0342 1000004, international format, no leading zero

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hello, I'd like to enquire about a legal matter."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message on WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 1.2 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-emerald shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:bottom-7 sm:right-7"
    >
      <MessageCircle size={21} className="text-white" fill="currentColor" strokeWidth={0} />
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-emerald/40 [animation-duration:3s]" />
    </motion.a>
  );
}

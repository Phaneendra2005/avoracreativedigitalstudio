"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, isWhatsAppConfigured } from "@/config/studio";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const whatsappUrl = buildWhatsAppUrl();
  const configured = isWhatsAppConfigured();

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleFallbackClick = () => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (!visible) return null;

  const content = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-[#0B0B0D] shadow-[0_0_20px_rgba(37,211,102,0.35)] transition-transform duration-300 group-hover:scale-105">
        <MessageCircle className="h-5 w-5 fill-current" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold tracking-wide text-[#F5F3EF] opacity-0 transition-all duration-300 group-hover:ml-2.5 group-hover:mr-2 group-hover:max-w-[160px] group-hover:opacity-100">
        Chat with AVORA
      </span>
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 right-4 z-40 sm:bottom-6 sm:right-6"
    >
      {configured && whatsappUrl ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with AVORA on WhatsApp"
          data-cursor="magnetic"
          className="group flex items-center rounded-full border border-[#C8A96B]/40 bg-[#111114]/92 p-1.5 shadow-[0_14px_35px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all duration-300 hover:border-[#C8A96B]"
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          onClick={handleFallbackClick}
          aria-label="Chat with AVORA — Go to Contact"
          data-cursor="magnetic"
          className="group flex items-center rounded-full border border-[#C8A96B]/40 bg-[#111114]/92 p-1.5 shadow-[0_14px_35px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all duration-300 hover:border-[#C8A96B]"
        >
          {content}
        </button>
      )}
    </motion.div>
  );
}

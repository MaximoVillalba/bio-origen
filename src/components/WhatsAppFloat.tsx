"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl("Hola Silvina, te escribo desde la web de BIO ORIGEN.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-green hover:bg-[#3f503a] text-paper px-4 py-3 rounded-full shadow-lg border border-paper/20 text-sm font-semibold transition-transform hover:scale-105"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">Escribime</span>
    </a>
  );
}

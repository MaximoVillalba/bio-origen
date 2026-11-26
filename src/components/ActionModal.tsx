"use client";

import React from "react";
import { X, MessageCircle, CreditCard, Globe } from "lucide-react";
import { EbookItem, SITE_CONFIG } from "@/data/siteData";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export type ModalState =
  | { type: "comunidad" }
  | { type: "ebook"; ebook: EbookItem }
  | null;

export function ActionModal({
  modal,
  onClose,
}: {
  modal: ModalState;
  onClose: () => void;
}) {
  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 backdrop-blur-[2px] p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded bg-paper border border-line p-7 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute top-4 right-4 p-1.5 text-muted hover:text-ink"
        >
          <X className="w-5 h-5" />
        </button>

        {modal.type === "comunidad" && (
          <div className="space-y-4">
            <div className="text-[0.69rem] font-bold tracking-[0.18em] uppercase text-gold">
              Comunidad privada · Mensual
            </div>
            <h3 className="text-2xl text-ink">Sumate a Comunidad BIO ORIGEN</h3>
            <p className="text-sm text-muted">
              Elegí tu modalidad de suscripción según tu ubicación. Una vez realizado el aporte, te damos la bienvenida al espacio privado.
            </p>

            <div className="p-3.5 rounded bg-sage/60 border border-[#d6ddce] text-sm">
              <strong className="text-green block">Valor mensual: $5.000 ARS / USD 5</strong>
              <span className="text-xs text-muted">Lanzamiento: 7 de diciembre de 2026</span>
            </div>

            <div className="space-y-2.5 pt-2">
              {SITE_CONFIG.paymentLinks.comunidadMercadoPago ? (
                <a
                  href={SITE_CONFIG.paymentLinks.comunidadMercadoPago}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-white font-semibold text-sm py-3 px-4 rounded transition-colors"
                >
                  <CreditCard className="w-4 h-4" />
                  Suscribirme en Argentina ($5.000 ARS)
                </a>
              ) : (
                <a
                  href={getWhatsAppUrl(
                    "Hola Silvina, quiero suscribirme a la Comunidad BIO ORIGEN en pesos ($5.000 ARS). ¿Me pasás los datos?"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-white font-semibold text-sm py-3 px-4 rounded transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Pedir link / Alias en Argentina ($5.000 ARS)
                </a>
              )}

              {SITE_CONFIG.paymentLinks.comunidadPaypal ? (
                <a
                  href={SITE_CONFIG.paymentLinks.comunidadPaypal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 border border-gold text-[#786234] hover:bg-[#eee5d1] font-semibold text-sm py-3 px-4 rounded transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  Suscribirme desde el exterior (USD 5)
                </a>
              ) : (
                <a
                  href={getWhatsAppUrl(
                    "Hola Silvina, quiero suscribirme a la Comunidad BIO ORIGEN desde el exterior (USD 5)."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 border border-gold text-[#786234] hover:bg-[#eee5d1] font-semibold text-sm py-3 px-4 rounded transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  Consultar suscripción exterior (USD 5)
                </a>
              )}
            </div>
          </div>
        )}

        {modal.type === "ebook" && (
          <div className="space-y-4">
            <div className="text-[0.69rem] font-bold tracking-[0.18em] uppercase text-gold">
              Biblioteca BIO ORIGEN · {modal.ebook.duration}
            </div>
            <h3 className="text-2xl text-ink">{modal.ebook.title}</h3>
            <p className="text-sm text-muted">{modal.ebook.description}</p>

            <div className="p-3.5 rounded bg-cream border border-line text-sm flex items-center justify-between">
              <span className="text-muted">Recorrido sugerido:</span>
              <strong className="text-ink">{modal.ebook.duration}</strong>
            </div>

            <div className="pt-2">
              <a
                href={
                  modal.ebook.paymentLink ||
                  getWhatsAppUrl(
                    `Hola Silvina, me interesa el material "${modal.ebook.title}" (${modal.ebook.duration}) de la Biblioteca BIO ORIGEN.`
                  )
                }
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-white font-semibold text-sm py-3 px-4 rounded transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Solicitar este cuaderno por WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import React from "react";
import { X, MessageCircle, CreditCard, Globe } from "lucide-react";
import { EbookItem, SITE_CONFIG } from "@/data/siteData";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export type ModalState =
  | { type: "comunidad" }
  | { type: "membresia" }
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
          className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-paper/95 border border-line text-ink hover:bg-cream shadow-sm transition-colors"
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
              <span className="text-xs text-muted">Acceso inmediato al espacio privado</span>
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

        {modal.type === "membresia" && (
          <div className="space-y-4">
            <div className="text-[0.69rem] font-bold tracking-[0.18em] uppercase text-gold">
              Encuentros virtuales en vivo · Mensual
            </div>
            <h3 className="text-2xl text-ink">Sumate a Membresía BIO ORIGEN</h3>
            <p className="text-sm text-muted">
              Elegí tu modalidad de pago según tu ubicación. Una vez realizado el aporte, coordinamos tu ingreso a los encuentros en vivo.
            </p>

            <div className="p-3.5 rounded bg-lavender/60 border border-[#dcd4e6] text-sm">
              <strong className="text-violet block">Valor mensual: $30.000 ARS / USD 40</strong>
              <span className="text-xs text-muted">Acceso a encuentros grupales virtuales en vivo</span>
            </div>

            <div className="space-y-2.5 pt-2">
              {SITE_CONFIG.paymentLinks.membresiaMercadoPago ? (
                <a
                  href={SITE_CONFIG.paymentLinks.membresiaMercadoPago}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-white font-semibold text-sm py-3 px-4 rounded transition-colors"
                >
                  <CreditCard className="w-4 h-4" />
                  Suscribirme en Argentina ($30.000 ARS)
                </a>
              ) : (
                <a
                  href={getWhatsAppUrl(
                    "Hola Silvina, quiero sumarme a la Membresía BIO ORIGEN en pesos ($30.000 ARS). ¿Me pasás el link de pago?"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-white font-semibold text-sm py-3 px-4 rounded transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Pedir link de pago en Argentina ($30.000 ARS)
                </a>
              )}

              {SITE_CONFIG.paymentLinks.membresiaPaypal ? (
                <a
                  href={SITE_CONFIG.paymentLinks.membresiaPaypal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 border border-gold text-[#786234] hover:bg-[#eee5d1] font-semibold text-sm py-3 px-4 rounded transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  Suscribirme desde el exterior (USD 40)
                </a>
              ) : (
                <a
                  href={getWhatsAppUrl(
                    "Hola Silvina, quiero sumarme a la Membresía BIO ORIGEN desde el exterior (USD 40)."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 border border-gold text-[#786234] hover:bg-[#eee5d1] font-semibold text-sm py-3 px-4 rounded transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  Consultar suscripción exterior (USD 40)
                </a>
              )}
            </div>
          </div>
        )}

        {modal.type === "ebook" && (
          <div className="space-y-4">
            {modal.ebook.coverImage && (
              <div className="w-full h-64 rounded overflow-hidden border border-line bg-[#181207]">
                <img
                  src={modal.ebook.coverImage}
                  alt={modal.ebook.title}
                  className="w-full h-full object-contain"
                />
              </div>
            )}
            <div className="text-[0.69rem] font-bold tracking-[0.18em] uppercase text-gold">
              Biblioteca BIO ORIGEN · {modal.ebook.duration}
            </div>
            <h3 className="text-2xl text-ink">{modal.ebook.title}</h3>
            <p className="text-sm text-muted">{modal.ebook.description}</p>

            <div className="p-3.5 rounded bg-cream border border-line text-sm flex items-center justify-between">
              <span className="text-muted">Recorrido sugerido:</span>
              <strong className="text-ink">{modal.ebook.duration}</strong>
            </div>

            {modal.ebook.mercadoPagoLink || modal.ebook.paypalLink ? (
              <div className="pt-2 space-y-2.5">
                {modal.ebook.mercadoPagoLink && (
                  <a
                    href={modal.ebook.mercadoPagoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-white font-semibold text-sm py-3 px-4 rounded transition-colors"
                  >
                    <CreditCard className="w-4 h-4" />
                    Adquirir con Mercado Pago (Argentina)
                  </a>
                )}
                {modal.ebook.paypalLink && (
                  <a
                    href={modal.ebook.paypalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 border border-gold text-[#786234] hover:bg-[#eee5d1] font-semibold text-sm py-3 px-4 rounded transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                    Adquirir con PayPal (Exterior)
                  </a>
                )}
                <a
                  href={getWhatsAppUrl(
                    `Hola Silvina, ya realicé el pago del ebook "${modal.ebook.title}" (${modal.ebook.duration}) y te envío el comprobante para recibirlo.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 text-xs text-muted hover:text-ink pt-1 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Enviar comprobante por WhatsApp
                </a>
              </div>
            ) : (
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
            )}
          </div>
        )}
      </div>
    </div>
  );
}





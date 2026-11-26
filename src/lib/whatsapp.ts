export const WHATSAPP_NUMBER = "5492604000000"; // Reemplazar por el teléfono real de Silvina

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

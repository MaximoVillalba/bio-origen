export const WHATSAPP_NUMBER = "5492604385821"; // Reemplazar por el teléfono real de Silvina

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}




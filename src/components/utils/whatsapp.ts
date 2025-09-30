/**
 * Utilidades para WhatsApp Business
 * Auto Solutions Azua
 */

const WHATSAPP_NUMBER = "8099126152";

/**
 * Crea un enlace de WhatsApp con mensaje pre-escrito
 */
export function createWhatsAppLink(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

/**
 * Abre WhatsApp con mensaje de cotización
 */
export function sendQuoteRequest(formData: {
  name: string;
  phone: string;
  vehicle: string;
  part: string;
}): void {
  const message = `🚗 *SOLICITUD DE COTIZACIÓN - Auto Solutions Azua*

👤 *Cliente:* ${formData.name}
📱 *Teléfono:* ${formData.phone}
🚙 *Vehículo:* ${formData.vehicle}
🔧 *Repuesto necesario:* ${formData.part}

¡Hola! Me interesa obtener una cotización para el repuesto mencionado. ¿Podrían ayudarme con precio y disponibilidad?

Gracias.`;

  const whatsappLink = createWhatsAppLink(message);
  window.open(whatsappLink, '_blank');
  
  // Mostrar confirmación
  setTimeout(() => {
    alert('✅ Redirigiendo a WhatsApp. Si no se abre automáticamente, puedes llamarnos al (809) 912-6152');
  }, 500);
}

/**
 * Mensaje general de contacto
 */
export function sendGeneralMessage(): void {
  const message = `¡Hola Auto Solutions Azua! 👋

Me gustaría obtener información sobre sus repuestos automotrices. 

¿Podrían ayudarme?`;

  const whatsappLink = createWhatsAppLink(message);
  window.open(whatsappLink, '_blank');
}

/**
 * Mensaje para consulta de servicios
 */
export function sendServicesInquiry(): void {
  const message = `🔧 *CONSULTA DE SERVICIOS - Auto Solutions Azua*

¡Hola! Me interesa conocer más sobre sus servicios digitales y funcionalidades disponibles.

¿Podrían brindarme más información?`;

  const whatsappLink = createWhatsAppLink(message);
  window.open(whatsappLink, '_blank');
}

/**
 * Mensaje para consulta sobre capacitación
 */
export function sendTrainingInquiry(): void {
  const message = `📚 *SOLICITUD DE CAPACITACIÓN - Auto Solutions Azua*

¡Hola! Me interesa recibir capacitación básica para gestionar productos y precios en el sitio web.

¿Podrían proporcionarme información sobre este servicio?`;

  const whatsappLink = createWhatsAppLink(message);
  window.open(whatsappLink, '_blank');
}

/**
 * Enlace directo de teléfono
 */
export function callBusiness(): void {
  window.open('tel:+18099126152', '_self');
}
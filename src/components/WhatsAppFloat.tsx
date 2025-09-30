import { MessageCircle } from "lucide-react";
import { sendGeneralMessage } from "./utils/whatsapp";

/**
 * Botón flotante de WhatsApp
 * Siempre visible en la esquina inferior derecha
 */
export function WhatsAppFloat() {
  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      <button
        onClick={sendGeneralMessage}
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 animate-pulse hover:animate-none"
        title="Contactar por WhatsApp"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
      
      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block">
        <div className="bg-gray-800 text-white text-sm py-2 px-3 rounded-lg whitespace-nowrap">
          ¡Escríbenos por WhatsApp!
          <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800 absolute top-full right-4"></div>
        </div>
      </div>
    </div>
  );
}
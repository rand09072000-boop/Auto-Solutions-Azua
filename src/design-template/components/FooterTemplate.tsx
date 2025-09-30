import { Wrench, MapPin, Phone, Mail, Clock, Facebook, Instagram, MessageCircle } from "lucide-react";

/**
 * FOOTER TEMPLATE
 * ===============
 * 
 * Footer completo y profesional con:
 * 
 * 1. INFORMACIÓN DE LA EMPRESA:
 *    - Logo y descripción breve
 *    - Enlaces a redes sociales
 * 
 * 2. ENLACES RÁPIDOS:
 *    - Navegación principal del sitio
 * 
 * 3. CATEGORÍAS DE PRODUCTOS:
 *    - Principales categorías de repuestos
 * 
 * 4. INFORMACIÓN DE CONTACTO:
 *    - Dirección física
 *    - Teléfonos y WhatsApp
 *    - Email
 *    - Horarios de atención
 * 
 * 5. BARRA INFERIOR:
 *    - Copyright
 *    - Enlaces legales
 */

export function FooterTemplate() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* INFORMACIÓN DE LA EMPRESA */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Wrench className="h-6 w-6 sm:h-8 sm:w-8" />
              <div>
                <h3 className="text-lg sm:text-xl font-bold">Auto Solutions Azua</h3>
                <p className="text-xs sm:text-sm opacity-90">Repuestos de calidad</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm opacity-80 leading-relaxed">
              Servicio cercano, confiable y rápido en la región sur de República Dominicana. 
              Repuestos de calidad a buen precio.
            </p>
            <div className="flex gap-4">
              <Facebook className="h-5 w-5 opacity-80 hover:opacity-100 cursor-pointer transition-opacity" />
              <Instagram className="h-5 w-5 opacity-80 hover:opacity-100 cursor-pointer transition-opacity" />
              <MessageCircle className="h-5 w-5 opacity-80 hover:opacity-100 cursor-pointer transition-opacity" />
            </div>
          </div>

          {/* ENLACES RÁPIDOS */}
          <div className="space-y-4">
            <h4 className="font-semibold">Enlaces Rápidos</h4>
            <div className="space-y-2 text-sm">
              <a href="#inicio" className="block opacity-80 hover:opacity-100 transition-opacity">Inicio</a>
              <a href="#productos" className="block opacity-80 hover:opacity-100 transition-opacity">Productos</a>
              <a href="#servicios" className="block opacity-80 hover:opacity-100 transition-opacity">Servicios</a>
              <a href="#nosotros" className="block opacity-80 hover:opacity-100 transition-opacity">Nosotros</a>
              <a href="#contacto" className="block opacity-80 hover:opacity-100 transition-opacity">Contacto</a>
            </div>
          </div>

          {/* CATEGORÍAS */}
          <div className="space-y-4">
            <h4 className="font-semibold">Categorías</h4>
            <div className="space-y-2 text-sm">
              <a href="#" className="block opacity-80 hover:opacity-100 transition-opacity">Aceites y Lubricantes</a>
              <a href="#" className="block opacity-80 hover:opacity-100 transition-opacity">Bujías y Encendido</a>
              <a href="#" className="block opacity-80 hover:opacity-100 transition-opacity">Frenos y Suspensión</a>
              <a href="#" className="block opacity-80 hover:opacity-100 transition-opacity">Filtros</a>
              <a href="#" className="block opacity-80 hover:opacity-100 transition-opacity">Baterías</a>
              <a href="#" className="block opacity-80 hover:opacity-100 transition-opacity">Accesorios</a>
            </div>
          </div>

          {/* INFORMACIÓN DE CONTACTO */}
          <div className="space-y-4">
            <h4 className="font-semibold">Información de Contacto</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <div>
                  <p>Azua de Compostela</p>
                  <p>República Dominicana</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <div>
                  <p>(809) 123-4567</p>
                  <p>WhatsApp disponible</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <p>info@autosolutionsazua.com</p>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 mt-1 flex-shrink-0" />
                <div>
                  <p>Lun - Vie: 8:00 - 18:00</p>
                  <p>Sáb: 8:00 - 14:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BARRA INFERIOR */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm opacity-80">
              © 2023 Auto Solutions Azua. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Política de Privacidad</a>
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Términos y Condiciones</a>
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Garantías</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
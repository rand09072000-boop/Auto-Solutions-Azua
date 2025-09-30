import { Wrench, Phone, MapPin, Clock, Menu, X, MessageCircle } from "lucide-react";
import { Button } from "../../components/ui/button";
import { useState } from "react";

/**
 * NAVEGACIÓN TEMPLATE
 * ===================
 * 
 * Barra de navegación principal con:
 * - Información de contacto en la parte superior (desktop)
 * - Logo y nombre de la empresa
 * - Menú de navegación responsivo
 * - Botón de WhatsApp prominent
 * - Menú hamburguesa para móviles
 */

interface NavigationTemplateProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function NavigationTemplate({ currentPage, onPageChange }: NavigationTemplateProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "inicio", label: "Inicio" },
    { id: "servicios", label: "Servicios" },
    { id: "nosotros", label: "Sobre Nosotros" }
  ];

  return (
    <header className="bg-primary text-primary-foreground">
      {/* Top bar with contact info - Solo visible en desktop */}
      <div className="bg-primary/90 py-2 px-4 hidden lg:block">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span className="text-sm">(809) 123-4567</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">Azua, República Dominicana</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span className="text-sm">Lun-Sáb 8:00-18:00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="py-3 px-4 lg:py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo y nombre de empresa */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Wrench className="h-6 w-6 sm:h-8 sm:w-8" />
            <div>
              <h1 className="text-lg sm:text-xl font-bold">Auto Solutions Azua</h1>
              <p className="text-xs sm:text-sm opacity-90 hidden sm:block">Repuestos de calidad</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`transition-colors ${
                  currentPage === item.id 
                    ? "text-accent" 
                    : "hover:text-accent"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <Button variant="secondary" className="hidden lg:inline-flex">
            WhatsApp
          </Button>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 py-4 border-t border-primary-foreground/20">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onPageChange(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left py-2 transition-colors ${
                    currentPage === item.id 
                      ? "text-accent" 
                      : "hover:text-accent"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 space-y-2">
                <Button variant="secondary" className="w-full sm:w-fit gap-2">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </Button>
                <div className="text-xs opacity-75 space-y-1">
                  <div className="flex items-center gap-2">
                    <Phone className="h-3 w-3" />
                    <span>(809) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3 w-3" />
                    <span>Lun-Sáb 8:00-18:00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
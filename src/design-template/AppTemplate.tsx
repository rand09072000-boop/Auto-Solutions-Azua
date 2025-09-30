import { useState } from "react";
import { NavigationTemplate } from "./components/NavigationTemplate";
import { HomePageTemplate } from "./components/HomePageTemplate";
import { ServicesPageTemplate } from "./components/ServicesPageTemplate";
import { AboutPageTemplate } from "./components/AboutPageTemplate";
import { FooterTemplate } from "./components/FooterTemplate";

/**
 * PLANTILLA DE DISEÑO - AUTO SOLUTIONS AZUA
 * ==========================================
 * 
 * Esta es una versión de diseño/plantilla del sitio web completo
 * de Auto Solutions Azua. Mantiene toda la estructura, contenido
 * y funcionalidad del sitio original como referencia.
 * 
 * CARACTERÍSTICAS:
 * - Diseño completamente responsivo (móvil, tablet, desktop)
 * - Navegación funcional entre páginas
 * - Optimizado para repuestos automotrices
 * - Enfoque en la región sur de República Dominicana
 * - Formularios de contacto y cotización
 * - Integración con WhatsApp y redes sociales
 */

export default function AppTemplate() {
  const [currentPage, setCurrentPage] = useState("inicio");

  const renderPage = () => {
    switch (currentPage) {
      case "inicio":
        return <HomePageTemplate onNavigate={setCurrentPage} />;
      case "servicios":
        return <ServicesPageTemplate />;
      case "nosotros":
        return <AboutPageTemplate />;
      default:
        return <HomePageTemplate onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationTemplate currentPage={currentPage} onPageChange={setCurrentPage} />
      {renderPage()}
      <FooterTemplate />
    </div>
  );
}
import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { HomePage } from "./components/HomePage";
import { ServicesPage } from "./components/ServicesPage";
import { AboutPage } from "./components/AboutPage";
import { Footer } from "./components/Footer";
import { WhatsAppFloat } from "./components/WhatsAppFloat";

export default function App() {
  const [currentPage, setCurrentPage] = useState("inicio");

  const renderPage = () => {
    switch (currentPage) {
      case "inicio":
        return <HomePage onNavigate={setCurrentPage} />;
      case "servicios":
        return <ServicesPage />;
      case "nosotros":
        return <AboutPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      {renderPage()}
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
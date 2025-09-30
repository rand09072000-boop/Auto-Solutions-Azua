import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { useState } from "react";
import { sendQuoteRequest, sendGeneralMessage, callBusiness } from "./utils/whatsapp";
import { 
  Wrench, 
  Shield, 
  Clock, 
  Star, 
  CheckCircle,
  Phone,
  MessageCircle,
  Truck,
  Award,
  Settings,
  Battery,
  Zap
} from "lucide-react";

const featuredProducts = [
  {
    icon: Battery,
    name: "Aceites para Motor",
    description: "Aceites sintéticos y convencionales para todo tipo de vehículos",
    features: ["5W-30, 10W-40", "Marcas reconocidas", "Excelente protección"]
  },
  {
    icon: Zap,
    name: "Bujías y Sistema Eléctrico",
    description: "Bujías de calidad premium y componentes eléctricos",
    features: ["NGK, Bosch", "Larga duración", "Mejor encendido"]
  },
  {
    icon: Settings,
    name: "Filtros y Bandas",
    description: "Filtros de aire, aceite y combustible. Bandas de distribución",
    features: ["Filtración óptima", "Fácil instalación", "Compatibilidad garantizada"]
  },
  {
    icon: Wrench,
    name: "Piezas de Motor",
    description: "Repuestos originales y aftermarket para motor",
    features: ["Calidad garantizada", "Precios competitivos", "Stock permanente"]
  }
];

const benefits = [
  {
    icon: Shield,
    title: "Calidad Garantizada",
    description: "Repuestos originales y de marcas reconocidas"
  },
  {
    icon: Clock,
    title: "Servicio Rápido",
    description: "Atención inmediata y entrega oportuna"
  },
  {
    icon: Star,
    title: "Asesoría Experta",
    description: "Te ayudamos a encontrar la pieza correcta"
  },
  {
    icon: Truck,
    title: "Envío a Domicilio",
    description: "Llevamos los repuestos hasta tu ubicación"
  }
];

interface HomePageProps {
  onNavigate?: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicle: '',
    part: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleQuoteSubmit = () => {
    if (!formData.name.trim()) {
      alert('Por favor ingresa tu nombre.');
      return;
    }
    
    if (!formData.part.trim()) {
      alert('Por favor describe qué repuesto necesitas.');
      return;
    }
    
    sendQuoteRequest(formData);
    
    // Limpiar formulario después del envío
    setFormData({ name: '', phone: '', vehicle: '', part: '' });
    
    // Mensaje de confirmación adicional
    setTimeout(() => {
      alert('📱 Tu solicitud se ha enviado a WhatsApp. ¡Te responderemos pronto!');
    }, 1000);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary/95 to-primary/80 text-primary-foreground">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1613214150333-53afb7561e6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvJTIwcmVwYWlyJTIwc2hvcCUyMG1lY2hhbmljJTIwZ2FyYWdlfGVufDF8fHx8MTc1OTA4NTA3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Auto Solutions Azua"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-12 sm:py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 lg:space-y-8">
              <div className="space-y-4">
                <Badge variant="outline" className="border-white text-white text-xs sm:text-sm">
                  Región Sur de República Dominicana
                </Badge>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight">
                  Repuestos de Calidad
                  <span className="block text-secondary">a Buen Precio</span>
                </h2>
                <p className="text-base sm:text-lg opacity-90 max-w-lg">
                  En Auto Solutions Azua ofrecemos servicio cercano, confiable y rápido. 
                  Repuestos para vehículos livianos y pesados con la mejor asesoría.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto" onClick={() => onNavigate?.('servicios')}>
                  Ver Servicios
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-white border-white hover:bg-white hover:text-primary gap-2 w-full sm:w-auto"
                  onClick={sendGeneralMessage}
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </Button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 pt-6 lg:pt-8">
                {benefits.map((benefit, index) => {
                  const IconComponent = benefit.icon;
                  return (
                    <div key={index} className="text-center">
                      <IconComponent className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2 text-secondary" />
                      <p className="text-xs sm:text-sm">{benefit.title}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-card/10 backdrop-blur-sm rounded-lg p-6 lg:p-8 border border-white/20 mt-8 lg:mt-0">
              <h3 className="text-lg lg:text-xl font-bold mb-4 lg:mb-6">¿Qué necesitas para tu vehículo?</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Nombre completo"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 placeholder:text-white/70 text-white text-sm sm:text-base"
                />
                <input
                  type="tel"
                  placeholder="Teléfono"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 placeholder:text-white/70 text-white text-sm sm:text-base"
                />
                <input
                  type="text"
                  placeholder="Modelo del vehículo"
                  value={formData.vehicle}
                  onChange={(e) => handleInputChange('vehicle', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 placeholder:text-white/70 text-white text-sm sm:text-base"
                />
                <textarea
                  placeholder="¿Qué repuesto necesitas?"
                  rows={3}
                  value={formData.part}
                  onChange={(e) => handleInputChange('part', e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 placeholder:text-white/70 text-white resize-none text-sm sm:text-base"
                />
                <Button 
                  className="w-full" 
                  variant="secondary"
                  onClick={handleQuoteSubmit}
                >
                  Solicitar Cotización
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 sm:py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Nuestros Productos Principales</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Contamos con un amplio inventario de repuestos para vehículos livianos y algunos pesados, 
              con asesoría experta para que compres la pieza correcta.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((product, index) => {
              const IconComponent = product.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center">
                    <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{product.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {product.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">¿Por Qué Elegir Auto Solutions Azua?</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Somos tu aliado confiable en el mantenimiento de tu vehículo
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div key={index} className="text-center">
                  <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit">
                    <IconComponent className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">¿Necesitas un Repuesto?</h2>
          <p className="text-base sm:text-lg opacity-90 mb-6 sm:mb-8 max-w-2xl mx-auto">
            Contáctanos ahora y recibe asesoría personalizada. Te ayudamos a encontrar 
            exactamente lo que tu vehículo necesita.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-6 sm:mb-8">
            <Button 
              size="lg" 
              variant="secondary" 
              className="gap-2 w-full sm:w-auto"
              onClick={sendGeneralMessage}
            >
              <MessageCircle className="h-5 w-5" />
              Escribir por WhatsApp
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-white border-white hover:bg-white hover:text-primary gap-2 w-full sm:w-auto"
              onClick={callBusiness}
            >
              <Phone className="h-5 w-5" />
              Llamar Ahora
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 text-xs sm:text-sm opacity-80">
            <div className="flex items-center justify-center gap-2">
              <Award className="h-4 w-4" />
              <span>Repuestos Garantizados</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Clock className="h-4 w-4" />
              <span>Atención Rápida</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Truck className="h-4 w-4" />
              <span>Envío a Domicilio</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
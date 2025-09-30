import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { 
  ShoppingCart, 
  MessageCircle, 
  Calendar, 
  Facebook, 
  Instagram, 
  Shield, 
  Zap, 
  Clock, 
  Users, 
  TrendingUp,
  CheckCircle2,
  Star,
  Smartphone,
  Globe,
  FileText,
  Phone
} from "lucide-react";

/**
 * PÁGINA DE SERVICIOS TEMPLATE
 * ============================
 * 
 * Página dedicada a mostrar todas las funcionalidades digitales
 * disponibles para potenciar el negocio de repuestos automotrices:
 * 
 * 1. HERO SECTION:
 *    - Introducción a servicios digitales
 * 
 * 2. FUNCIONALIDADES PRINCIPALES:
 *    - Carrito de compras
 *    - Formularios inteligentes
 *    - Chat en línea
 *    - Sistema de reservas
 *    - Integración con redes sociales
 *    - Seguridad y confianza
 * 
 * 3. RENDIMIENTO Y SEGURIDAD:
 *    - Carga rápida
 *    - Diseño responsivo
 *    - Seguridad
 *    - Disponibilidad 24/7
 * 
 * 4. VENTAJA COMPETITIVA:
 *    - Análisis de la competencia
 *    - Características diferenciadoras
 * 
 * 5. RECURSOS Y MANTENIMIENTO:
 *    - Gestión de contenido
 *    - Capacitación
 *    - Soporte técnico
 */

export function ServicesPageTemplate() {
  const digitalServices = [
    {
      icon: ShoppingCart,
      title: "Carrito de Compras",
      description: "Sistema completo para que los clientes puedan agregar productos y realizar pedidos en línea de manera fácil y segura.",
      features: ["Catálogo de productos", "Gestión de inventario", "Procesamiento de órdenes"]
    },
    {
      icon: FileText,
      title: "Formularios Inteligentes",
      description: "Formularios personalizados para cotizaciones, consultas técnicas y solicitudes específicas de repuestos.",
      features: ["Cotizaciones automáticas", "Consultas técnicas", "Formularios personalizados"]
    },
    {
      icon: MessageCircle,
      title: "Chat en Línea",
      description: "Atención al cliente en tiempo real a través de WhatsApp Business y chat integrado en el sitio web.",
      features: ["WhatsApp Business", "Chat en tiempo real", "Soporte técnico"]
    },
    {
      icon: Calendar,
      title: "Sistema de Reservas",
      description: "Permite a los clientes reservar productos o agendar servicios de instalación y mantenimiento.",
      features: ["Reserva de productos", "Agendamiento", "Notificaciones automáticas"]
    },
    {
      icon: Facebook,
      title: "Integración con Redes Sociales",
      description: "Conexión directa con Facebook e Instagram para mostrar productos y generar engagement.",
      features: ["Publicación automática", "Gestión de redes", "Marketing digital"]
    },
    {
      icon: Shield,
      title: "Seguridad y Confianza",
      description: "Sitio web seguro con certificados SSL y sistemas de protección de datos de clientes.",
      features: ["Certificado SSL", "Protección de datos", "Transacciones seguras"]
    }
  ];

  const performanceFeatures = [
    {
      icon: Zap,
      title: "Carga Rápida",
      description: "Optimizado especialmente para dispositivos móviles con tiempos de carga ultra rápidos."
    },
    {
      icon: Smartphone,
      title: "Diseño Responsivo",
      description: "Funciona perfectamente en celulares, tablets y computadoras de escritorio."
    },
    {
      icon: Shield,
      title: "Sitio Seguro",
      description: "Protección completa para que los clientes confíen en realizar compras y compartir información."
    },
    {
      icon: Clock,
      title: "Disponibilidad 24/7",
      description: "Los clientes pueden consultar productos y hacer pedidos en cualquier momento del día."
    }
  ];

  const competitiveAdvantages = [
    "Respuesta rápida por WhatsApp con fotos claras de productos",
    "Ofertas atractivas y promociones especiales",
    "Información actualizada de inventario en tiempo real",
    "Asesoría técnica especializada para cada vehículo",
    "Integración con redes sociales para mayor alcance"
  ];

  const maintenanceServices = [
    {
      title: "Gestión de Contenido",
      description: "Actualización de productos, precios e información general del sitio web.",
      included: true
    },
    {
      title: "Capacitación Básica",
      description: "Entrenamiento para que puedas subir productos y cambiar precios tú mismo.",
      included: true
    },
    {
      title: "Soporte Técnico",
      description: "Asistencia técnica para resolver problemas y optimizar el funcionamiento.",
      included: false
    },
    {
      title: "Actualizaciones de Seguridad",
      description: "Mantenimiento preventivo y actualizaciones de seguridad del sitio.",
      included: false
    }
  ];

  return (
    <div className="min-h-screen">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-r from-primary/95 to-primary/80 text-primary-foreground py-12 sm:py-16 lg:py-20">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1706777373948-4a6cdce75975?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlY2hub2xvZ3klMjBkaWdpdGFsfGVufDF8fHx8MTc1OTE4MDM3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Servicios digitales"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <Badge variant="outline" className="border-white text-white mb-4 text-xs sm:text-sm">
            Servicios Digitales
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            Funcionalidades Especiales
          </h1>
          <p className="text-base sm:text-lg lg:text-xl opacity-90 max-w-2xl mx-auto">
            Descubre todas las funcionalidades que podemos implementar para hacer crecer tu negocio online
          </p>
        </div>
      </section>

      {/* FUNCIONALIDADES DIGITALES */}
      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Funcionalidades Disponibles</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Implementamos las mejores herramientas digitales para potenciar tu negocio
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {digitalServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* RENDIMIENTO Y SEGURIDAD */}
      <section className="py-12 sm:py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Velocidad y Seguridad</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Priorizamos la velocidad de carga y la seguridad para generar confianza en tus clientes
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {performanceFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ANÁLISIS COMPETITIVO */}
      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 order-2 lg:order-1">
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold">Ventaja Competitiva</h2>
                <p className="text-base sm:text-lg text-muted-foreground">
                  Basándonos en el análisis de la competencia, implementamos las mejores prácticas que te darán ventaja:
                </p>
              </div>

              <ul className="space-y-3">
                {competitiveAdvantages.map((advantage, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Star className="h-5 w-5 text-accent-foreground mt-0.5 flex-shrink-0" />
                    <span className="text-sm sm:text-base">{advantage}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <Button size="lg" className="gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Consultar Implementación
                </Button>
              </div>
            </div>

            <div className="relative order-1 lg:order-2">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1659035259667-b7ff7efe29dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNoZWNrbGlzdCUyMGZvcm18ZW58MXx8fHwxNzU5MDg2MTc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Cuestionario de funcionalidades"
                className="w-full h-64 sm:h-80 lg:h-96 object-contain rounded-lg bg-muted/50 p-4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* RECURSOS Y MANTENIMIENTO */}
      <section className="py-12 sm:py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Recursos y Mantenimiento</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Te ayudamos con la gestión de contenido y te capacitamos para que puedas mantener tu sitio actualizado
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {maintenanceServices.map((service, index) => (
              <Card key={index} className={`relative ${service.included ? 'border-green-200 bg-green-50/50' : 'border-orange-200 bg-orange-50/50'}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${service.included ? 'bg-green-500' : 'bg-orange-500'}`} />
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                  </div>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge variant={service.included ? "default" : "secondary"} className="text-xs">
                    {service.included ? "Incluido" : "Servicio Adicional"}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground mb-4">
              "Sí, me interesa aprender lo básico para subir productos y cambiar precios"
            </p>
            <Button variant="outline" className="gap-2">
              <Users className="h-4 w-4" />
              Solicitar Capacitación
            </Button>
          </div>
        </div>
      </section>

      {/* LLAMADA A LA ACCIÓN */}
      <section className="py-12 sm:py-16 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">¿Listo para Digitalizar tu Negocio?</h2>
          <p className="text-base sm:text-lg opacity-90 mb-6 sm:mb-8 max-w-2xl mx-auto">
            Implementamos todas estas funcionalidades de manera gradual, empezando por lo esencial y agregando características según tus necesidades.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" variant="secondary" className="gap-2 w-full sm:w-auto">
              <MessageCircle className="h-5 w-5" />
              Hablar por WhatsApp
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary gap-2 w-full sm:w-auto">
              <Phone className="h-5 w-5" />
              Llamar para Consulta
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { 
  Target, 
  Eye, 
  Users, 
  Award, 
  Clock, 
  CheckCircle,
  Star,
  Shield,
  Wrench,
  MapPin,
  Truck,
  Heart,
  TrendingUp
} from "lucide-react";

/**
 * PÁGINA SOBRE NOSOTROS TEMPLATE
 * ==============================
 * 
 * Página institucional que presenta la empresa con:
 * 
 * 1. HERO SECTION:
 *    - Presentación de la empresa
 * 
 * 2. MISIÓN Y VISIÓN:
 *    - Propósito de la empresa
 *    - Proyección a futuro
 * 
 * 3. VALORES CORPORATIVOS:
 *    - 4 valores principales que guían la empresa
 * 
 * 4. HISTORIA DE LA EMPRESA:
 *    - Origen y evolución
 *    - Compromisos y logros
 * 
 * 5. PRODUCTOS Y SERVICIOS:
 *    - Lista completa de repuestos disponibles
 *    - Asesoría especializada
 * 
 * 6. ESTADÍSTICAS:
 *    - Números que demuestran credibilidad
 * 
 * 7. PRESENCIA DIGITAL:
 *    - Importancia de estar en internet
 *    - Enfoque en la región sur
 */

const companyValues = [
  {
    icon: Shield,
    title: "Calidad Garantizada",
    description: "Trabajamos solo con repuestos de marcas reconocidas y ofrecemos garantía en todos nuestros productos."
  },
  {
    icon: Heart,
    title: "Servicio Cercano",
    description: "Tratamos a cada cliente como familia, brindando atención personalizada y cálida."
  },
  {
    icon: Clock,
    title: "Rapidez y Eficiencia",
    description: "Entendemos que tu tiempo es valioso. Por eso ofrecemos servicio ágil y entregas oportunas."
  },
  {
    icon: Star,
    title: "Asesoría Experta",
    description: "Nuestro equipo tiene años de experiencia y te ayuda a encontrar exactamente lo que necesitas."
  }
];

const stats = [
  { icon: Users, value: "1000+", label: "Clientes Satisfechos" },
  { icon: Clock, value: "5+", label: "Años de Experiencia" },
  { icon: Award, value: "95%", label: "Clientes que Regresan" },
  { icon: Star, value: "4.8", label: "Calificación Promedio" }
];

const products = [
  "Aceites para vehículos de todas las viscosidades",
  "Filtros de aire, aceite y combustible",
  "Bujías de encendido de marcas premium",
  "Bandas de distribución y accesorias",
  "Piezas de motor y componentes internos",
  "Luces y sistema de iluminación",
  "Baterías para vehículos livianos y pesados",
  "Repuestos para sistemas de frenos",
  "Componentes de suspensión",
  "Accesorios y herramientas automotrices"
];

export function AboutPageTemplate() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-r from-primary/95 to-primary/80 text-primary-foreground py-12 sm:py-16 lg:py-20">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1613214150333-53afb7561e6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvJTIwcmVwYWlyJTIwc2hvcCUyMG1lY2hhbmljJTIwZ2FyYWdlfGVufDF8fHx8MTc1OTA4NTA3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Auto Solutions Azua"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <Badge variant="outline" className="border-white text-white mb-4 text-xs sm:text-sm">
            Sobre Nosotros
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            Auto Solutions Azua
          </h1>
          <p className="text-base sm:text-lg lg:text-xl opacity-90 max-w-2xl mx-auto">
            Comprometidos con ofrecer repuestos de calidad a buen precio, 
            con un servicio al cliente cercano, confiable y rápido en la región sur.
          </p>
        </div>
      </section>

      {/* MISIÓN Y VISIÓN */}
      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Misión */}
            <Card className="p-8 border-2 border-primary/20">
              <div className="text-center mb-6">
                <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit">
                  <Target className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-primary">Nuestra Misión</h2>
              </div>
              <p className="text-lg text-center text-muted-foreground leading-relaxed">
                Ofrecer repuestos automotrices de calidad a precios justos, brindando un servicio 
                al cliente cercano, confiable y rápido, con asesoría experta para que cada cliente 
                encuentre exactamente lo que necesita para su vehículo.
              </p>
            </Card>

            {/* Visión */}
            <Card className="p-8 border-2 border-primary/20">
              <div className="text-center mb-6">
                <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit">
                  <Eye className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-primary">Nuestra Visión</h2>
              </div>
              <p className="text-lg text-center text-muted-foreground leading-relaxed">
                Ser uno de los suplidores de repuestos más reconocidos en la región sur de 
                República Dominicana, tanto de forma presencial como en línea, siendo la 
                primera opción para conductores que buscan calidad y confianza.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* VALORES CORPORATIVOS */}
      <section className="py-12 sm:py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Nuestros Valores</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Los principios que guían cada decisión y cada interacción con nuestros clientes
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {companyValues.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-3">{value.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* HISTORIA DE LA EMPRESA */}
      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 order-2 lg:order-1">
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold">Nuestra Historia</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Auto Solutions Azua nació de la pasión por el mundo automotriz y la necesidad 
                  de ofrecer repuestos de calidad en la región sur de República Dominicana. 
                  Comenzamos como un pequeño negocio familiar con la visión de brindar servicio 
                  cercano y confiable.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Con el tiempo, hemos crecido gracias a la confianza de nuestros clientes, 
                  manteniendo siempre nuestros valores de calidad, honestidad y servicio rápido. 
                  Hoy, nos enorgullece ser una referencia en repuestos automotrices en Azua.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Servicio personalizado y asesoría experta</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Repuestos de marcas reconocidas mundialmente</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Presencia física y digital para mayor comodidad</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Compromiso con la región sur del país</span>
                </div>
              </div>
            </div>

            <div className="relative order-1 lg:order-2">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1577801347179-8356c29eb6fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvJTIwcGFydHMlMjB0ZWFtJTIwd29ya3Nob3B8ZW58MXx8fHwxNzU5MTg3MjAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Auto Solutions Azua - Equipo"
                className="w-full h-64 sm:h-80 lg:h-96 object-contain rounded-lg bg-muted/50 p-4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTOS Y SERVICIOS */}
      <section className="py-12 sm:py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Nuestros Productos y Servicios</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Contamos con un amplio inventario para vehículos livianos y algunos pesados
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {products.map((product, index) => (
              <div key={index} className="flex items-start gap-3 bg-card p-4 rounded-lg">
                <Wrench className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <span className="text-sm">{product}</span>
              </div>
            ))}
          </div>

          {/* Asesoría especializada */}
          <div className="mt-12 bg-primary/5 rounded-lg p-8 text-center">
            <h3 className="text-xl font-bold mb-4">Asesoría Especializada</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Nuestro equipo de expertos te ayuda a seleccionar la pieza correcta para tu vehículo. 
              No solo vendemos repuestos, también brindamos el conocimiento para que tomes la mejor decisión.
            </p>
            <div className="flex justify-center gap-4">
              <Badge variant="outline" className="gap-1">
                <CheckCircle className="h-3 w-3" />
                Identificación de piezas
              </Badge>
              <Badge variant="outline" className="gap-1">
                <CheckCircle className="h-3 w-3" />
                Compatibilidad garantizada
              </Badge>
              <Badge variant="outline" className="gap-1">
                <CheckCircle className="h-3 w-3" />
                Recomendaciones de mantenimiento
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* ESTADÍSTICAS */}
      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Nuestros Logros</h2>
            <p className="text-base sm:text-lg text-muted-foreground">
              Números que reflejan nuestro compromiso con la excelencia
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRESENCIA DIGITAL */}
      <section className="py-12 sm:py-16 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 sm:mb-12">
            <TrendingUp className="h-12 w-12 sm:h-16 sm:w-16 mx-auto mb-4 text-secondary" />
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Presencia Digital</h2>
            <p className="text-base sm:text-lg opacity-90 max-w-2xl mx-auto">
              Reconocemos que hoy en día todo el mundo busca por internet primero. Por eso, 
              queremos que la gente pueda ver lo que vendemos, hacer pedidos y contactarnos 
              fácilmente desde el celular o la computadora.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="mb-4 p-3 bg-white/10 rounded-full w-fit mx-auto">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">Presencia Local</h3>
              <p className="text-sm opacity-80">Reconocidos en toda la región sur</p>
            </div>
            <div className="text-center">
              <div className="mb-4 p-3 bg-white/10 rounded-full w-fit mx-auto">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">Servicio Completo</h3>
              <p className="text-sm opacity-80">Desde la asesoría hasta la entrega</p>
            </div>
            <div className="text-center">
              <div className="mb-4 p-3 bg-white/10 rounded-full w-fit mx-auto">
                <Star className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">Confianza Digital</h3>
              <p className="text-sm opacity-80">Presencia seria en internet</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
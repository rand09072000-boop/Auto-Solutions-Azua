# Guía de Diseño - Auto Solutions Azua

## 🎨 Sistema de Diseño Visual

### **Paleta de Colores**

```css
/* Colores Principales */
--primary: #1e40af;           /* Azul corporativo - Confianza y profesionalismo */
--primary-foreground: #ffffff; /* Texto sobre azul */

--secondary: #f97316;         /* Naranja - Energía y call-to-action */
--secondary-foreground: #ffffff; /* Texto sobre naranja */

/* Colores de Soporte */
--background: #ffffff;        /* Fondo principal */
--foreground: #0f172a;       /* Texto principal */
--muted: #f1f5f9;           /* Fondos suaves */
--muted-foreground: #64748b; /* Texto secundario */

/* Estados */
--accent: #f97316;          /* Acentos y hover */
--border: rgba(0,0,0,0.1);  /* Bordes sutiles */
```

### **Tipografía**

```css
/* Jerarquía de Texto */
h1: 2xl (1.5rem) - font-medium   /* Títulos principales */
h2: xl (1.25rem) - font-medium   /* Títulos de sección */
h3: lg (1.125rem) - font-medium  /* Subtítulos */
h4: base (1rem) - font-medium    /* Títulos menores */
p: base (1rem) - font-normal     /* Texto corrido */
small: sm (0.875rem) - font-normal /* Texto pequeño */
```

## 📐 Layout y Espaciado

### **Breakpoints Responsivos**
- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md/lg)
- **Desktop**: > 1024px (lg+)

### **Container Principal**
```css
max-width: 7xl (80rem = 1280px)
margin: 0 auto
padding: 1rem (mobile) | 2rem (desktop)
```

### **Espaciado Consistente**
- **Secciones**: py-12 sm:py-16 (3rem-4rem)
- **Elementos**: gap-4 sm:gap-6 lg:gap-8
- **Cards**: p-6 lg:p-8
- **Componentes**: space-y-4 sm:space-y-6

## 🎯 Componentes de UI

### **Botones**
```tsx
// Primario (Azul)
<Button size="lg" className="gap-2">
  <Icon className="h-5 w-5" />
  Texto del Botón
</Button>

// Secundario (Naranja)
<Button size="lg" variant="secondary" className="gap-2">
  Ver Servicios
</Button>

// Outline
<Button size="lg" variant="outline" className="gap-2">
  Contactar
</Button>
```

### **Cards**
```tsx
<Card className="hover:shadow-lg transition-shadow">
  <CardHeader>
    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
      <Icon className="h-6 w-6 text-primary" />
    </div>
    <CardTitle>Título</CardTitle>
    <CardDescription>Descripción</CardDescription>
  </CardHeader>
  <CardContent>
    Contenido de la card
  </CardContent>
</Card>
```

### **Badges**
```tsx
// Para categorías y etiquetas
<Badge variant="outline" className="border-white text-white">
  Región Sur de RD
</Badge>

// Para estados
<Badge variant="default">Incluido</Badge>
<Badge variant="secondary">Servicio Adicional</Badge>
```

## 🖼️ Uso de Imágenes

### **Hero Images**
- **Resolución**: 1080px mínimo de ancho
- **Aspect Ratio**: 16:9 o 21:9
- **Overlay**: bg-gradient + opacity-20
- **Fuente**: Unsplash con términos específicos

### **Product Images**
- **Icons**: Lucide React icons (h-8 w-8)
- **Background**: bg-primary/10 rounded-full
- **Color**: text-primary

### **Content Images**
- **Tamaño**: object-contain para productos
- **Background**: bg-muted/50 para contraste
- **Border Radius**: rounded-lg

## 📱 Patrones Responsivos

### **Grid Layouts**
```tsx
// 4 columnas responsivas
<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

// 2 columnas con orden invertido en móvil
<div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
  <div className="order-2 lg:order-1">Contenido</div>
  <div className="order-1 lg:order-2">Imagen</div>
</div>
```

### **Text Scaling**
```tsx
// Títulos que escalan
<h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl">

// Espaciado que se adapta
<div className="space-y-6 lg:space-y-8">
```

## 🚀 Elementos de Conversión

### **Call-to-Action Sections**
```tsx
<section className="py-12 sm:py-16 px-4 bg-primary text-primary-foreground">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-2xl sm:text-3xl font-bold mb-4">
      Título de Acción
    </h2>
    <p className="opacity-90 mb-6 sm:mb-8">
      Descripción persuasiva
    </p>
    <div className="flex flex-col sm:flex-row justify-center gap-4">
      <Button size="lg" variant="secondary">
        Acción Principal
      </Button>
      <Button size="lg" variant="outline">
        Acción Secundaria
      </Button>
    </div>
  </div>
</section>
```

### **Formularios de Lead**
```tsx
<div className="bg-card/10 backdrop-blur-sm rounded-lg p-6 lg:p-8 border border-white/20">
  <h3 className="text-lg lg:text-xl font-bold mb-4 lg:mb-6">
    ¿Qué necesitas para tu vehículo?
  </h3>
  <div className="space-y-4">
    <input
      placeholder="Nombre completo"
      className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 placeholder:text-white/70 text-white"
    />
    {/* Más campos */}
    <Button className="w-full" variant="secondary">
      Solicitar Cotización
    </Button>
  </div>
</div>
```

## 🎯 Elementos de Credibilidad

### **Estadísticas**
```tsx
<div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
  {stats.map((stat) => (
    <Card className="text-center">
      <CardContent className="p-6">
        <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
          <Icon className="h-8 w-8 text-primary" />
        </div>
        <div className="text-3xl font-bold text-primary mb-1">
          {stat.value}
        </div>
        <div className="text-sm text-muted-foreground">
          {stat.label}
        </div>
      </CardContent>
    </Card>
  ))}
</div>
```

### **Lista de Beneficios**
```tsx
<div className="space-y-3">
  {benefits.map((benefit) => (
    <div className="flex items-center gap-2">
      <CheckCircle className="h-5 w-5 text-green-500" />
      <span>{benefit}</span>
    </div>
  ))}
</div>
```

## 🔧 Mejores Prácticas

### **Performance**
- Lazy loading para imágenes
- Optimización de bundle size
- Minimización de re-renders

### **Accessibility**
- Alt text en todas las imágenes
- Contraste adecuado (WCAG AA)
- Navegación por teclado

### **SEO**
- Estructura semántica HTML5
- Meta tags descriptivos
- Jerarquía de headings correcta

### **Mobile First**
- Diseño iniciando desde móvil
- Touch targets de 44px mínimo
- Texto legible sin zoom

---

Esta guía asegura consistencia visual y funcional en toda la aplicación de Auto Solutions Azua.
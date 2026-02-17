# Constructora Cistacruz PRO

Sitio web profesional para Constructora Cistacruz SRL - Desarrollado con Next.js 14, TypeScript y Tailwind CSS.

## 🚀 Características

- ✨ **Next.js 14** con App Router y TypeScript
- 🎨 **Tailwind CSS** con tema personalizado
- 🎭 **Framer Motion** para animaciones premium
- 📱 **Responsive Design** - Mobile, Tablet, Desktop
- ⚡ **Performance optimizado** con Turbopack
- 🎯 **SEO** optimizado para Santa Cruz, Bolivia

## 🎨 Design System

- **Colores de marca**: Gris Concreto, Azul Marino, Naranja Seguridad
- **Fuentes**: Montserrat (headings) + Inter (body)
- **Componentes reutilizables**: Buttons, Cards, Inputs, Badges
- **Animaciones**: Fade, Slide, Scale, Parallax

## 📦 Componentes Creados

### Sitio Público
- ✅ **Navbar** con scroll effects y menú móvil
- ✅ **Hero** con Framer Motion animations
- ✅ **AnimatedCounter** con Intersection Observer
- ✅ **Footer** con links y redes sociales
- ✅ **WhatsAppButton** flotante con tooltip
- ✅ **HomePage** completa con todas las secciones

### Características Premium
- Animaciones suaves con Framer Motion
- Contadores animados (años, proyectos, clientes)
- Cards interactivas con hover effects
- Gradients y efectos glassmorphism
- Scroll indicator animado

## 🛠️ Tecnologías

```json
{
  "framework": "Next.js 14",
  "language": "TypeScript",
  "styling": "Tailwind CSS",
  "animations": "Framer Motion",
  "icons": "Lucide React + React Icons",
  "forms": "React Hook Form + Zod",
  "carousel": "Swiper",
  "notifications": "Sonner"
}
```

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar producción
npm run start
```

El sitio estará disponible en [http://localhost:3000](http://localhost:3000)

## 📁 Estructura del Proyecto

```
cistacruz-pro/
├── src/
│   ├── app/                 # App Router pages
│   │   ├── layout.tsx       # Layout principal
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Estilos globales
│   ├── components/
│   │   ├── site/            # Componentes públicos
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── AnimatedCounter.tsx
│   │   │   └── WhatsAppButton.tsx
│   │   └── ui/              # Componentes UI reutilizables
│   ├── lib/                 # Utilidades y configuración
│   └── types/               # TypeScript types
├── public/
│   └── images/              # Imágenes estáticas
├── tailwind.config.ts       # Configuración Tailwind
└── next.config.ts           # Configuración Next.js
```

## 🎯 Próximas Características

### Páginas Pendientes
- [ ] Proyectos con filtrado dinámico
- [ ] Detalle de proyecto con galería lightbox
- [ ] Servicios con animaciones
- [ ] Nosotros con team
- [ ] Contacto con Google Maps y formulario

### Backend & Database
- [ ] MongoDB + Mongoose
- [ ] API Routes para CRUD
- [ ] NextAuth para autenticación
- [ ] Nodemailer para emails

### Panel de Administración
- [ ] Dashboard con estadísticas
- [ ] CRUD de proyectos
- [ ] Gestión de leads
- [ ] Upload de imágenes

### Características Avanzadas
- [ ] Slider de proyectos con Swiper
- [ ] Lightbox para galería de imágenes
- [ ] Google Maps integrado
- [ ] Video background en hero
- [ ] Testimonials slider
- [ ] Blog/noticias

## 🔧 Variables de Entorno

Crear archivo `.env.local`:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/cistacruz

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=tu-secret-key

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=info@cistacruz.com
EMAIL_PASSWORD=tu-password

# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=tu-api-key

# WhatsApp
NEXT_PUBLIC_WHATSAPP_NUMBER=591XXXXXXXX

# Site
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 📞 Contacto

**Constructora Cistacruz SRL**
- 📍 Comercial Albicar, 3er Anillo Interno, Santa Cruz de la Sierra, Bolivia
- 📱 WhatsApp: +591 XXX XXXXX
- 📧 Email: info@cistacruz.com
- 🕐 Lun-Vie: 8:00-18:00 | Sáb: 9:00-13:00

## 📄 Licencia

© 2026 Constructora Cistacruz SRL. Todos los derechos reservados.

---

**Desarrollado con ❤️ usando Next.js 14**

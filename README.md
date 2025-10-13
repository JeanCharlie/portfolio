# 🚀 Portfolio Personal - Jeankarlo Santana

Un portfolio moderno y responsivo desarrollado con Next.js 15, TypeScript y Tailwind CSS, con soporte completo para internacionalización (español/inglés).

## ✨ Características

- **🌐 Internacionalización**: Soporte completo para español e inglés
- **🎨 Diseño Moderno**: UI/UX limpia y profesional con modo oscuro
- **📱 Responsive**: Optimizado para todos los dispositivos
- **⚡ Rendimiento**: Optimizado con Next.js 15 y App Router
- **🔧 TypeScript**: Tipado fuerte para mejor mantenibilidad
- **🎭 Animaciones**: Transiciones suaves con Framer Motion
- **♿ Accesibilidad**: Cumple estándares de accesibilidad web

## 🛠️ Tecnologías

- **Framework**: Next.js 15 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React
- **Internacionalización**: Sistema personalizado optimizado

## 🚀 Instalación y Desarrollo

### Prerrequisitos

- Node.js 18+ 
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd portfolio

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Construcción para producción
npm run build

# Iniciar servidor de producción
npm start

# Linting
npm run lint
```

## 📁 Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── [locale]/          # Rutas dinámicas por idioma
│   │   ├── layout.tsx     # Layout específico del idioma
│   │   └── page.tsx       # Página principal
│   ├── layout.tsx         # Layout raíz
│   └── page.tsx           # Redirección a idioma por defecto
├── components/            # Componentes reutilizables
│   ├── layout/           # Componentes de layout
│   ├── sections/         # Secciones de la página
│   └── ui/               # Componentes de UI base
├── hooks/                # Hooks personalizados
├── lib/                  # Utilidades y configuraciones
├── data/                 # Datos estáticos
└── styles/               # Estilos globales
```

## 🌐 Internacionalización

El portfolio incluye un sistema de internacionalización optimizado que soporta:

- **Español** (`/es`) - Idioma por defecto
- **Inglés** (`/en`)

### Características del Sistema i18n

- ✅ **SSR Compatible**: Sin problemas de hidratación
- ✅ **TypeScript**: Tipado fuerte para las traducciones
- ✅ **Optimizado**: Hooks memoizados para mejor rendimiento
- ✅ **SEO Friendly**: URLs limpias para cada idioma

Para más detalles, consulta [INTERNATIONALIZATION.md](./INTERNATIONALIZATION.md)

## 🎨 Personalización

### Colores y Temas

El proyecto usa un sistema de colores personalizado con Tailwind CSS:

- **Modo Claro**: Colores suaves y profesionales
- **Modo Oscuro**: Tema oscuro automático basado en preferencias del sistema

### Contenido

Para personalizar el contenido:

1. **Información Personal**: Edita `src/lib/translations.ts`
2. **Proyectos**: Modifica `src/data/projects.ts`
3. **Experiencia**: Actualiza `src/data/experience.ts`

## 📱 Responsive Design

- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**: 
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px

## ⚡ Optimizaciones de Rendimiento

- **Image Optimization**: Next.js Image con optimización automática
- **Code Splitting**: Carga lazy de componentes
- **Bundle Optimization**: Optimización automática de paquetes
- **Memoization**: Hooks optimizados con useCallback y useMemo

## 🔧 Configuración

### Variables de Entorno

Crea un archivo `.env.local` para configuraciones locales:

```env
# Opcional: Configuraciones específicas del entorno
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Configuración de Next.js

El proyecto está configurado con:

- **App Router**: Última versión de Next.js
- **TypeScript**: Configuración estricta
- **Tailwind CSS**: Configuración personalizada
- **ESLint**: Reglas de linting optimizadas

## 🚀 Despliegue

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel
```

### Otras Plataformas

El proyecto es compatible con cualquier plataforma que soporte Next.js:

- **Netlify**
- **Railway**
- **Heroku**
- **AWS Amplify**

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](./LICENSE) para más detalles.

## 👨‍💻 Autor

**Jeankarlo Santana**
- GitHub: [@JeanCharlie](https://github.com/JeanCharlie)
- LinkedIn: [jeankarlo-santana-romero](https://www.linkedin.com/in/jeankarlo-santana-romero/)
- Email: romerojk14@gmail.com

---

⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!
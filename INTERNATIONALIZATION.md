# 🌐 Guía de Internacionalización

Esta guía explica cómo funciona el sistema de internacionalización personalizado implementado en el portfolio, sin dependencias externas.

## 📋 Tabla de Contenidos

- [Arquitectura del Sistema](#arquitectura-del-sistema)
- [Configuración](#configuración)
- [Uso en Componentes](#uso-en-componentes)
- [Traducciones de Datos](#traducciones-de-datos)
- [Agregar Nuevos Idiomas](#agregar-nuevos-idiomas)
- [Mejores Prácticas](#mejores-prácticas)
- [Troubleshooting](#troubleshooting)

## 🏗️ Arquitectura del Sistema

### Estructura de Archivos

```
src/
├── lib/
│   ├── translations.ts          # Traducciones de UI centralizadas
│   └── utils.ts                 # Utilidades (formatDate con i18n)
├── hooks/
│   └── useTranslations.ts       # Hook personalizado para i18n
├── data/
│   ├── projects.ts              # Datos de proyectos con traducciones
│   └── experience.ts            # Datos de experiencia con traducciones
└── app/
    ├── [locale]/                # Rutas dinámicas por idioma
    │   ├── layout.tsx
    │   └── page.tsx
    ├── layout.tsx               # Layout raíz
    └── page.tsx                 # Redirección automática
```

### Flujo de Funcionamiento

1. **Detección de Idioma**: El hook `useTranslations` extrae el idioma de la URL (`/es` o `/en`)
2. **SSR Seguro**: Durante el renderizado del servidor, siempre usa español para evitar hidratación mismatch
3. **Hidratación**: Después de la hidratación, detecta y aplica el idioma correcto desde la URL
4. **Navegación**: El cambio de idioma actualiza la URL manteniendo la ruta actual
5. **Datos Dinámicos**: Los datos (proyectos y experiencia) se cargan según el idioma actual

### Sistema Sin Dependencias

Este sistema **NO** usa librerías externas como `next-intl`, `react-i18next` o similares. Todo está implementado de manera nativa con:

- **Hook personalizado** (`useTranslations`)
- **Tipado TypeScript** fuerte
- **File-based routing** de Next.js con `[locale]`
- **Optimizaciones React** (useCallback, useMemo)

## ⚙️ Configuración

### Idiomas Soportados

```typescript
// src/lib/translations.ts
export type Locale = 'es' | 'en';

const SUPPORTED_LOCALES: Locale[] = ['es', 'en'];
const DEFAULT_LOCALE: Locale = 'es';
```

### Estructura de Traducciones de UI

```typescript
export interface TranslationKeys {
  nav: {
    experience: string;
    projects: string;
    contact: string;
  };
  hero: {
    greeting: string;
    description1: string;
    description2: string;
    viewLinkedIn: string;
    viewGitHub: string;
  };
  experience: {
    title: string;
    current: string;
    learnMore: string;
  };
  projects: {
    title: string;
    code: string;
    preview: string;
  };
  contact: {
    title: string;
    description: string;
    // ... más campos del formulario
  };
  months: {
    january: string;
    february: string;
    march: string;
    // ... resto de meses
  };
  footer: {
    rights: string;
  };
}

export const translations: Record<Locale, TranslationKeys> = {
  es: { /* traducciones en español */ },
  en: { /* traducciones en inglés */ }
};
```

## 🎯 Uso en Componentes

### 1. Traducciones de UI

Para textos estáticos de la interfaz (botones, títulos, labels, etc.):

```typescript
import { useTranslations } from '@/hooks/useTranslations';

function MyComponent() {
  const { t, locale, changeLocale } = useTranslations();
  
  return (
    <div>
      <h1>{t('hero.greeting')}</h1>
      <p>{t('hero.description1')}</p>
      <button onClick={() => changeLocale(locale === 'es' ? 'en' : 'es')}>
        {locale === 'es' ? 'EN' : 'ES'}
      </button>
    </div>
  );
}
```

### 2. Traducciones de Datos Dinámicos

Para contenido como proyectos, experiencia, etc.:

```typescript
import { useTranslations } from '@/hooks/useTranslations';
import { projectsData } from '@/data/projects';

function Projects() {
  const { t, locale } = useTranslations();
  const projects = projectsData[locale]; // Obtiene proyectos en el idioma actual
  
  return (
    <section>
      <h2>{t('projects.title')}</h2>
      {projects.map(project => (
        <div key={project.id}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </section>
  );
}
```

### 3. Formateo de Fechas

Para fechas traducidas:

```typescript
import { useTranslations } from '@/hooks/useTranslations';
import { formatDate } from '@/lib/utils';

function Experience() {
  const { locale } = useTranslations();
  
  return (
    <div>
      <p>{formatDate('2025-03', locale)}</p>
      {/* Español: "marzo de 2025" */}
      {/* Inglés: "March 2025" */}
    </div>
  );
}
```

### Características del Hook

- **`t(key: string)`**: Función para obtener traducciones de UI
- **`locale`**: Idioma actual ('es' | 'en')
- **`changeLocale(newLocale)`**: Cambiar idioma programáticamente
- **Memoización**: Optimizado con `useCallback` y `useMemo` para mejor rendimiento
- **SSR Safe**: No causa errores de hidratación

## 📊 Traducciones de Datos

Los datos dinámicos (proyectos, experiencia) se estructuran de manera diferente a las traducciones de UI:

### Estructura de Datos

```typescript
// src/data/projects.ts
import { Locale } from '@/lib/translations';

export const projectsData: Record<Locale, Project[]> = {
  es: [
    {
      id: 'proyecto-1',
      title: 'Mi Proyecto',
      description: 'Descripción en español...',
      technologies: ['Next.js', 'TypeScript'],
      liveUrl: 'https://ejemplo.com',
      featured: true
    }
  ],
  en: [
    {
      id: 'proyecto-1',
      title: 'My Project',
      description: 'Description in English...',
      technologies: ['Next.js', 'TypeScript'],
      liveUrl: 'https://ejemplo.com',
      featured: true
    }
  ]
};
```

### Uso en Componentes

```typescript
import { useTranslations } from '@/hooks/useTranslations';
import { projectsData } from '@/data/projects';

export function Projects() {
  const { locale } = useTranslations();
  const projects = projectsData[locale];
  
  return (
    <>
      {projects.map(project => (
        <article key={project.id}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </article>
      ))}
    </>
  );
}
```

## ➕ Agregar Nuevos Idiomas

### 1. Actualizar Tipos

```typescript
// src/lib/translations.ts
export type Locale = 'es' | 'en' | 'fr'; // Agregar francés

const SUPPORTED_LOCALES: Locale[] = ['es', 'en', 'fr'];
```

### 2. Agregar Traducciones de UI

```typescript
// src/lib/translations.ts
export const translations: Record<Locale, TranslationKeys> = {
  es: { /* ... */ },
  en: { /* ... */ },
  fr: {
    nav: {
      experience: 'Expérience',
      projects: 'Projets',
      contact: 'Contact'
    },
    hero: {
      greeting: 'Salut! Je suis Jeankarlo Santana',
      // ... resto de traducciones
    },
    months: {
      january: 'Janvier',
      february: 'Février',
      // ... resto de meses
    }
  }
};
```

### 3. Agregar Traducciones de Datos

```typescript
// src/data/projects.ts
export const projectsData: Record<Locale, Project[]> = {
  es: [ /* proyectos en español */ ],
  en: [ /* proyectos en inglés */ ],
  fr: [ /* proyectos en francés */ ]
};

// src/data/experience.ts
export const experienceData: Record<Locale, Experience[]> = {
  es: [ /* experiencia en español */ ],
  en: [ /* experiencia en inglés */ ],
  fr: [ /* experiencia en francés */ ]
};
```

### 4. Actualizar Hook

```typescript
// src/hooks/useTranslations.ts
const SUPPORTED_LOCALES: Locale[] = ['es', 'en', 'fr'];
```

### 5. Actualizar Utilidades

```typescript
// src/lib/utils.ts
// La función formatDate automáticamente usará el nuevo idioma
// si las traducciones de months están completas
```

## 🎨 Mejores Prácticas

### 1. Estructura de Claves

```typescript
// ✅ Bueno: Jerarquía clara
t('contact.form.name')
t('contact.form.email')
t('contact.form.submit')

// ❌ Evitar: Claves planas
t('contactName')
t('contactEmail')
t('contactSubmit')
```

### 2. Nombres Descriptivos

```typescript
// ✅ Bueno: Descriptivo
t('hero.viewLinkedIn')
t('contact.form.sending')

// ❌ Evitar: Abreviaciones
t('hero.li')
t('contact.sending')
```

### 3. Consistencia

```typescript
// ✅ Bueno: Consistente
t('nav.experience')
t('nav.projects')
t('nav.contact')

// ❌ Evitar: Inconsistente
t('nav.experience')
t('navigation.projects')
t('menu.contact')
```

### 4. Validación de Tipos

```typescript
// ✅ Bueno: TypeScript valida las claves
const greeting = t('hero.greeting'); // ✅ Válido
const invalid = t('hero.invalidKey'); // ❌ Error de TypeScript
```

## 🔧 Configuración Avanzada

### Variables en Traducciones

```typescript
// Para traducciones con variables, usar template strings
const message = `Hola ${name}, bienvenido a mi portfolio`;

// O implementar un sistema de interpolación
const tWithVars = (key: string, vars: Record<string, string>) => {
  let translation = t(key);
  Object.entries(vars).forEach(([varName, value]) => {
    translation = translation.replace(`{{${varName}}}`, value);
  });
  return translation;
};
```

### Pluralización

```typescript
// Implementar pluralización si es necesario
const getPlural = (count: number, singular: string, plural: string) => {
  return count === 1 ? singular : plural;
};

const message = `${count} ${getPlural(count, 'proyecto', 'proyectos')}`;
```

## 🐛 Troubleshooting

### Problema: Hidratación Mismatch

**Síntoma**: Error "Hydration failed because the server rendered text didn't match the client"

**Solución**: El hook ya maneja esto usando `mounted` state:

```typescript
const currentLocale = mounted ? locale : DEFAULT_LOCALE;
```

### Problema: Traducciones No Aparecen

**Síntoma**: Las claves aparecen en lugar de las traducciones

**Causas Comunes**:
1. Clave incorrecta en `t('clave.incorrecta')`
2. Traducción faltante en el archivo de traducciones
3. Error de TypeScript (verificar en consola)

### Problema: Cambio de Idioma No Funciona

**Síntoma**: El botón de cambio de idioma no actualiza el contenido

**Solución**: Verificar que el hook esté correctamente implementado:

```typescript
const changeLocale = useCallback((newLocale: Locale) => {
  const pathWithoutLocale = pathname.replace(/^\/(es|en)/, '') || '/';
  router.push(`/${newLocale}${pathWithoutLocale}`);
}, [router, pathname]);
```

### Problema: URLs Incorrectas

**Síntoma**: URLs como `/es/es` o `/en/en`

**Solución**: Verificar la lógica de extracción del pathname:

```typescript
const pathWithoutLocale = pathname.replace(/^\/(es|en)/, '') || '/';
```

## 📊 Métricas y Rendimiento

### Optimizaciones Implementadas

- **Memoización**: `useCallback` y `useMemo` para evitar re-renders
- **Lazy Loading**: Traducciones cargadas solo cuando es necesario
- **SSR Seguro**: Sin problemas de hidratación
- **Bundle Size**: Traducciones incluidas en el bundle principal

### Monitoreo

Para monitorear el rendimiento del sistema i18n:

```typescript
// Agregar logging en desarrollo
if (process.env.NODE_ENV === 'development') {
  console.log('Current locale:', locale);
  console.log('Translation key:', key);
}
```

## 🔄 Ventajas de Este Sistema

### vs. Librerías Externas (next-intl, react-i18next)

✅ **Sin dependencias**: Menos peso en el bundle, sin actualizaciones forzadas
✅ **Total control**: Personalización completa del comportamiento
✅ **Tipado fuerte**: TypeScript valida todas las claves de traducción
✅ **Rendimiento**: Optimizado específicamente para este proyecto
✅ **Sin configuración compleja**: Todo está centralizado y es fácil de entender
✅ **SSR compatible**: Sin problemas de hidratación

### Casos de Uso

- ✅ **Traducciones de UI**: Botones, títulos, mensajes
- ✅ **Traducciones de datos**: Proyectos, experiencia, contenido dinámico
- ✅ **Formateo de fechas**: Meses y años traducidos
- ✅ **Cambio de idioma**: Navegación fluida entre idiomas
- ✅ **SEO**: URLs limpias por idioma (`/es`, `/en`)

## 🚀 Implementación Paso a Paso

### Para Nuevos Proyectos

1. **Copiar archivos base**:
   - `src/lib/translations.ts`
   - `src/hooks/useTranslations.ts`
   - `src/lib/utils.ts` (función formatDate)

2. **Configurar Next.js**:
   - Crear estructura `app/[locale]/`
   - Configurar redirect en `app/page.tsx`

3. **Agregar traducciones**:
   - UI en `translations.ts`
   - Datos en archivos separados (`projects.ts`, etc.)

4. **Usar en componentes**:
   ```typescript
   const { t, locale } = useTranslations();
   ```

## 📚 Recursos Adicionales

- [Next.js App Router](https://nextjs.org/docs/app)
- [Next.js Internationalization](https://nextjs.org/docs/app/building-your-application/routing/internationalization)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [React Hooks](https://react.dev/reference/react)

## 🔍 Preguntas Frecuentes

### ¿Por qué no usar next-intl?

Este sistema personalizado es más simple, ligero y proporciona total control. next-intl es excelente pero agrega complejidad que no siempre es necesaria para proyectos pequeños/medianos.

### ¿Cómo agrego más traducciones?

1. Para UI: Agregar clave en `TranslationKeys` y valores en `translations`
2. Para datos: Agregar en el objeto `Record<Locale, T[]>` correspondiente

### ¿Es escalable?

Sí. Para proyectos muy grandes, puedes dividir `translations.ts` en múltiples archivos por sección y combinarlos.

### ¿Funciona con Server Components?

No directamente. El hook `useTranslations` requiere 'use client'. Para Server Components, puedes pasar el locale como prop y usar las traducciones directamente.

---

💡 **¿Tienes preguntas o sugerencias?** ¡Abre un issue en el repositorio!

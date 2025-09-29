# 🌍 Next.js 15 Multilingual Application with next-intl

A complete Next.js 15 application with full internationalization support using `next-intl` and App Router.

## ✨ Features

- ✅ **Multilingual Support**: Italian (default) and English
- ✅ **Locale-based Routing**: `/it` and `/en` routes
- ✅ **Localized Pathnames**: `/about` → `/chi-siamo` in Italian
- ✅ **Language Switcher**: Interactive IT/EN toggle
- ✅ **Active Navigation**: Current page highlighting
- ✅ **SEO Optimized**: Proper meta tags and URL structure
- ✅ **Static Generation**: Pre-rendered pages for performance
- ✅ **TypeScript**: Full type safety
- ✅ **Tailwind CSS**: Modern styling

## 🚀 Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   - Italian: http://localhost:3000/it
   - English: http://localhost:3000/en
   - Root redirect: http://localhost:3000 → redirects to `/it`

## 📁 Project Structure

```
project/
├── app/
│   ├── [locale]/              # Dynamic locale segment
│   │   ├── layout.tsx         # Locale-specific layout
│   │   ├── page.tsx           # Home page
│   │   └── about/
│   │       └── page.tsx       # About page
│   ├── layout.tsx             # Root layout (redirect only)
│   └── page.tsx               # Root redirect
├── components/
│   ├── locale-switcher.tsx    # Language switcher
│   ├── navigation.tsx         # Navigation menu
│   └── index.ts               # Component exports
├── messages/
│   ├── en.json                # English translations
│   └── it.json                # Italian translations
├── src/
│   └── i18n/
│       ├── routing.ts         # Routing configuration
│       ├── navigation.ts      # Navigation APIs
│       └── request.ts         # Request configuration
├── middleware.ts              # Locale middleware
└── next.config.ts             # Next.js configuration
```

## 🔧 Configuration

### Routing Configuration (`src/i18n/routing.ts`)

```typescript
import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'it'],
  defaultLocale: 'it',
  pathnames: {
    '/': '/',
    '/about': {
      it: '/chi-siamo'
    }
  }
});
```

### Middleware (`middleware.ts`)

```typescript
import createMiddleware from 'next-intl/middleware';
import {routing} from './src/i18n/routing';

export default createMiddleware(routing);
```

## 🌐 Available Routes

| Route | Italian | English |
|-------|---------|---------|
| Home | `/it` | `/en` |
| About | `/it/chi-siamo` | `/en/about` |

## 🎨 Components

### LocaleSwitcher
Interactive language switcher with active state highlighting.

### Navigation
Navigation menu with active page detection and localized labels.

## 📝 Adding New Translations

1. **Add to message files**:
   ```json
   // messages/en.json
   {
     "NewPage": {
       "title": "New Page"
     }
   }
   
   // messages/it.json
   {
     "NewPage": {
       "title": "Nuova Pagina"
     }
   }
   ```

2. **Use in components**:
   ```typescript
   // Server Component
   const t = await getTranslations('NewPage');
   return <h1>{t('title')}</h1>;
   
   // Client Component
   const t = useTranslations('NewPage');
   return <h1>{t('title')}</h1>;
   ```

## 🔗 Adding New Routes

1. **Update routing configuration**:
   ```typescript
   // src/i18n/routing.ts
   pathnames: {
     '/': '/',
     '/about': {
       it: '/chi-siamo'
     },
     '/contact': {
       it: '/contatti'
     }
   }
   ```

2. **Create page files**:
   ```
   app/[locale]/contact/page.tsx
   ```

3. **Update navigation**:
   ```typescript
   // components/navigation.tsx
   const navItems = [
     { href: '/', label: t('home') },
     { href: '/about', label: t('about') },
     { href: '/contact', label: t('contact') }
   ];
   ```

## 🏗️ Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 📚 Best Practices

1. **Server vs Client Components**:
   - Use `getTranslations()` in Server Components
   - Use `useTranslations()` in Client Components

2. **Static Generation**:
   - Always call `setRequestLocale(locale)` in pages
   - Use `generateStaticParams()` in layouts

3. **Error Handling**:
   - Validate locales with `hasLocale()`
   - Use `notFound()` for unsupported locales

4. **Performance**:
   - Use next-intl's `Link` component
   - Avoid unnecessary re-renders
   - Optimize translation loading

## 🎯 Key Features Explained

### Locale-based Routing
The `[locale]` dynamic segment automatically handles routing for different languages.

### Localized Pathnames
URLs are translated for better SEO and user experience in each language.

### Static Generation
All pages are pre-rendered at build time for optimal performance.

### Type Safety
Full TypeScript support with proper typing for translations and routing.

## 🚀 Production Deployment

The application is ready for deployment on platforms like:
- Vercel
- Netlify
- AWS Amplify
- Any Node.js hosting service

Make sure to set up proper environment variables and configure your hosting platform for static generation.

## 📖 Learn More

- [next-intl Documentation](https://next-intl-docs.vercel.app/)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Tailwind CSS](https://tailwindcss.com/)

---

Built with ❤️ using Next.js 15, next-intl, TypeScript, and Tailwind CSS.
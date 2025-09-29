import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'it', 'fr', 'es'],
  defaultLocale: 'it',
  pathnames: {
    '/': '/',
    '/about': {
      it: '/chi-siamo',
      fr: '/a-propos',
      es: '/acerca-de'
    },
    '/documentation': {
      it: '/documentazione',
      fr: '/documentation',
      es: '/documentacion'
    }
  }
});

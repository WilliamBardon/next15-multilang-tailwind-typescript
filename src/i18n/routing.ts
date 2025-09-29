import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'it'],
  defaultLocale: 'it',
  pathnames: {
    '/': '/',
    '/about': {
      it: '/chi-siamo'
    },
    '/documentation': {
      it: '/documentazione'
    }
  }
});

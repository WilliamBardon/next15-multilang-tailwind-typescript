'use client';

import {usePathname, useRouter} from '@/src/i18n/navigation';
import {useLocale} from 'next-intl';

export default function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const activeLocale = useLocale();

  const onSelectChange = (nextLocale: string) => {
    router.replace(pathname, {locale: nextLocale});
  };

  const locales = [
    { code: 'it', name: 'Italiano' },
    { code: 'en', name: 'English' },
    { code: 'fr', name: 'Français' },
    { code: 'es', name: 'Español' }
  ];

  return (
    <div className="flex space-x-2">
      {locales.map((locale) => (
        <button
          key={locale.code}
          onClick={() => onSelectChange(locale.code)}
          className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            activeLocale === locale.code
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {locale.name}
        </button>
      ))}
    </div>
  );
}

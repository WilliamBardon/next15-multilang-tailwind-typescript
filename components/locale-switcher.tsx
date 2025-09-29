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

  return (
    <div className="flex space-x-2">
      {['it', 'en'].map((locale) => (
        <button
          key={locale}
          onClick={() => onSelectChange(locale)}
          className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            activeLocale === locale
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {locale.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

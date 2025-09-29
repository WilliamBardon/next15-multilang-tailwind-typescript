'use client';

import {Link, usePathname} from '@/src/i18n/navigation';
import {useTranslations} from 'next-intl';

export default function Navigation() {
  const pathname = usePathname();
  const t = useTranslations('Navigation');

  const navItems = [
    { href: '/', label: t('home') },
    { href: '/about', label: t('about') },
    { href: '/documentation', label: t('documentation') }
  ];

  return (
    <nav className="flex space-x-6">
      {navItems.map((item) => {
        const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
        
        return (
          <Link
            key={item.href}
            href={item.href as '/' | '/about' | '/documentation'}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive
                ? 'bg-blue-900 text-white'
                : 'text-blue-900'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

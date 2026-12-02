'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from '@/lib/site';
import s from './Nav.module.sass';

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className={s['top-nav']} aria-label="Основная навигация">
      <ul className={s['top-nav__list']}>
        {navItems.map(({ href, label }) => {
          const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);

          return (
            <li
              key={href}
              className={`${s['top-nav__item']} ${isActive ? s['top-nav__item_active'] : ''}`}
            >
              <Link
                href={href}
                className={s['top-nav__link']}
                aria-current={isActive ? 'page' : undefined}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

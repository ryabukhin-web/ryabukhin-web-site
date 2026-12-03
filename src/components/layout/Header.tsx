'use client';

import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { Nav } from './Nav';
import { Wrapper } from '@/components/ui/Wrapper';
import s from './Header.module.sass';

type HeaderProps = {
  variant?: 'light' | 'dark';
};

export function Header({ variant = 'dark' }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const classes = clsx(s.header, variant && s[`header_${variant}`], {
     [s.header_scrolled]: scrolled,
   });

  return (
    <header className={classes}>
      <Wrapper>
        <div className={s.header__inner}>
          <div className={s.header__logo}>
            <Logo />
          </div>

          <div className={s.header__menu}>
            <Nav />
          </div>

          <div className={s.header__right}>
            <div className={s.header__search}>
              {/* <SearchLink /> */}
            </div>
          </div>
        </div>
      </Wrapper>
    </header>
  );
}

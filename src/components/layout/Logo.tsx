import Image from 'next/image';
import Link from 'next/link';
import s from './Logo.module.sass';
import site from '@/lib/site';

export function Logo() {
  return (
    <div className={s.logo}>
      <Link href="/" className={s.logo__link} aria-label={site.name}>
        <Image
          className={s.logo__image}
          src={site.logo}
          width={65}
          height={65}
          alt=""
          priority
        />
        <div className={s.logo__text}>
          <span className={s.logo__accent}>R</span>yabukhin
        </div>
      </Link>
    </div>
  );
}

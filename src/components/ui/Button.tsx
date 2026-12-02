import Link from 'next/link';
import s from './Button.module.sass';

type ButtonProps = {
  href: string;
  variant?: 'background' | 'transparent';
  children: React.ReactNode;
  external?: boolean;
};

export function Button({ href, variant = 'background', children, external }: ButtonProps) {
  const className = [s.button, s[`button_${variant}`]].filter(Boolean).join(' ');

  if (external) {
    return (
      <a className={className} href={href} target="_blank" rel="noreferrer">
        <span className={s.button__text}>{children}</span>
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      <span className={s.button__text}>{children}</span>
    </Link>
  );
}
import type { ReactNode } from 'react';
import s from './Title.module.sass';

type TitleLevel = 1 | 2 | 3 | 4 | 5 | 6;

type TitleProps = {
  children: ReactNode;
  level?: TitleLevel;
  variant?: string[];
  className?: string;
  id?: string;
};

export function Title({
  children,
  level = 2,
  variant = [],
  className,
  id,
}: TitleProps) {
  const Tag = `h${level}` as const;

  const classes = [
    s.title,
    ...variant.map((v) => s[v]),
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag id={id} className={classes}>
      {children}
    </Tag>
  );
}
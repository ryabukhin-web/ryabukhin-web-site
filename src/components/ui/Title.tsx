import type { ReactNode } from 'react';
import clsx from 'clsx';
import s from './Title.module.sass';

type TitleLevel = 1 | 2 | 3 | 4 | 5 | 6;
type TitleVariant = 'line' | 'accent' | 'center';

type TitleProps = {
  children: ReactNode;
  level?: TitleLevel;
  variant?: TitleVariant[];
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

  const classes = clsx(
    s.title,
    variant.map((v) => s[`title_${v}`]),
    className,
  );

  return (
    <Tag id={id} className={classes}>
      {children}
    </Tag>
  );
}
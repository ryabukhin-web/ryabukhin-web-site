import type { ElementType, ReactNode } from 'react';
import s from './Wrapper.module.sass';

type WrapperSize = 'narrow' | 'wide';

type WrapperProps = {
  children: ReactNode;
  size?: ContainerSize;
  as?: ElementType;
  className?: string;
  id?: string;
};

export function Wrapper({
  children,
  size,
  as: Tag = 'div',
  className,
  id,
}: WrapperProps) {
  const classes = [s.wrapper, size !== 'default' && s[`wrapper_${size}`], className]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag id={id} className={classes}>
      {children}
    </Tag>
  );
}

import clsx from 'clsx';
import s from './Badge.module.sass';

type BadgeProps = {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'muted';
  className?: string;
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span className={clsx(s.badge, s[`badge_${variant}`], className)}>
      {children}
    </span>
  );
}

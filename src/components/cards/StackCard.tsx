import { Badge } from '@/components/ui/Badge';
import type { StackCategory } from '@/lib/site';
import s from './StackCard.module.sass';

type StackCardProps = {
  category: StackCategory;
};

export function StackCard({ category }: StackCardProps) {
  return (
    <article className={s.card}>
      <h3 className={s.card__title}>{category.title}</h3>
      {/* <div class="task-item__text">{category.text}</div> */}
      <ul className={s.card__list}>
        {category.items.map((item) => (
          <li key={item}>
            <Badge variant="default">{item}</Badge>
          </li>
        ))}
      </ul>
    </article>
  );
}

import { Wrapper } from '@/components/ui/Wrapper';
import { Title } from '@/components/ui/Title';
import { StackCard } from '@/components/cards/StackCard';
import { stack } from '@/lib/site';
import s from './Stack.module.sass';

export function Stack() {
  return (
    <section className={s['stack']} id="stack">
      <Wrapper>
        <div className={s['stack__inner']}>
          <Title level={2} variant={['title_line']}>
            Стек и экспертиза
          </Title>

          
          <div className={s['stack__grid']}>
            {stack.map((category) => (
              <StackCard key={category.title} category={category} />
            ))}
          </div>
        </div>
      </Wrapper>
    </section>
  );
}

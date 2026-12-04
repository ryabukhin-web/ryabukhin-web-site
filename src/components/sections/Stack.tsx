import { Section } from '@/components/ui/Section';
import { Grid } from '@/components/ui/Grid';
import { StackCard } from '@/components/cards/StackCard';
import { stack } from '@/lib/site';

export function Stack() {
  return (
    <Section id="stack" title="Стек и экспертиза" theme="muted">
      <Grid columns={3} gap="md">
        {stack.map((category) => (
          <StackCard key={category.title} category={category} />
        ))}
      </Grid>
    </Section>
  );
}
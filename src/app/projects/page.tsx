import type { Metadata } from 'next';
import { Section } from '@/components/ui/Section';
import { Grid } from '@/components/ui/Grid';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { getAllProjects } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Проекты',
  description: 'Кейсы: задача, стек, результат.',
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <Section title="Проекты">
      <Grid columns={3} gap="lg">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </Grid>
    </Section>
  );
}
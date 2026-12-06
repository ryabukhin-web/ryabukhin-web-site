import Link from 'next/link';
import { Section } from '@/components/ui/Section';
import { Grid } from '@/components/ui/Grid';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { getAllProjects } from '@/lib/content';
import s from './Projects.module.sass';

export function Projects() {
  const projects = getAllProjects().filter((p) => p.featured).slice(0, 3);
  const all = projects.length ? projects : getAllProjects().slice(0, 3);

  if (!all.length) return null;

  return (
    <Section
      id="projects"
      title="Проекты"
      theme="default"
      action={
        <Link className={s['all-link']} href="/projects">
          <span>Все проекты</span>
          <span aria-hidden="true">→</span>
        </Link>
      }
    >
      <p className={s.lead}>Кейсы: задача, стек, результат.</p>

      <Grid columns={3} gap="lg">
        {all.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </Grid>
    </Section>
  );
}
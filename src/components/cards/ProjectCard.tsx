import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import type { ProjectMeta } from '@/lib/content';
import s from './ProjectCard.module.sass';

type ProjectCardProps = {
  project: ProjectMeta;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={s.card}>
      <Link className={s.card__inner} href={`/projects/${project.slug}`}>
        {project.cover && (
          <div className={s.card__image}>
            <Image
              src={project.cover}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className={s.card__img}
            />
          </div>
        )}

        <div className={s.card__body}>
          <div className={s.card__meta}>
            {project.role && <span className={s.card__role}>{project.role}</span>}
            <time className={s.card__date} dateTime={project.date}>
              {new Date(project.date).toLocaleDateString('ru-RU', {
                year: 'numeric',
                month: 'short',
              })}
            </time>
          </div>

          <h3 className={s.card__title}>{project.title}</h3>

          {project.description && <p className={s.card__text}>{project.description}</p>}

          {project.stack?.length ? (
            <ul className={s.card__stack}>
              {project.stack.slice(0, 4).map((tech) => (
                <li key={tech}>
                  <Badge variant="muted">{tech}</Badge>
                </li>
              ))}
            </ul>
          ) : null}

          {project.results?.length ? (
            <ul className={s.card__results}>
              {project.results.slice(0, 2).map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </Link>

      {(project.demo || project.repo) && (
        <div className={s.card__links}>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className={s.card__link}>
              Демо
            </a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className={s.card__link}>
              Код
            </a>
          )}
        </div>
      )}
    </article>
  );
}
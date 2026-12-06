import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Wrapper } from '@/components/ui/Wrapper';
import { Badge } from '@/components/ui/Badge';
import { getAllProjects, getProjectBySlug } from '@/lib/content';
import s from './page.module.sass';

export async function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.meta.title,
    description: project.meta.description,
    openGraph: { title: project.meta.title, images: project.meta.cover },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const { meta, html } = project;

  return (
    <Wrapper as="article" size="default">
      <Link href="/projects" className={s.back}>← Все проекты</Link>

      <header className={s.header}>
        <h1 className={s.title}>{meta.title}</h1>
        {meta.description && <p className={s.description}>{meta.description}</p>}

        <div className={s.meta}>
          {meta.role && <span><strong>Роль:</strong> {meta.role}</span>}
          <span>
            <strong>Дата:</strong>{' '}
            {new Date(meta.date).toLocaleDateString('ru-RU', { year: 'numeric', month: 'long' })}
          </span>
        </div>

        {meta.stack?.length ? (
          <ul className={s.stack}>
            {meta.stack.map((tech) => (
              <li key={tech}><Badge variant="muted">{tech}</Badge></li>
            ))}
          </ul>
        ) : null}

        {(meta.demo || meta.repo) && (
          <div className={s.links}>
            {meta.demo && <a href={meta.demo} target="_blank" rel="noreferrer">Демо →</a>}
            {meta.repo && <a href={meta.repo} target="_blank" rel="noreferrer">Код →</a>}
          </div>
        )}
      </header>

      {meta.cover && (
        <div className={s.cover}>
          <Image src={meta.cover} alt="" fill sizes="(max-width: 1200px) 100vw, 1200px" className={s.coverImg} />
        </div>
      )}

      <div className={s.content} dangerouslySetInnerHTML={{ __html: html }} />

      {meta.results?.length ? (
        <section className={s.results}>
          <h2>Результаты</h2>
          <ul>
            {meta.results.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </section>
      ) : null}

      {meta.gallery?.length ? (
        <section className={s.gallery}>
          <h2>Изображения</h2>
          <div className={s.galleryGrid}>
            {meta.gallery.map((src, i) => (
              <div key={src} className={s.galleryItem}>
                <Image
                  src={src}
                  alt={`${meta.title} — изображение ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={s.galleryImg}
                />
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </Wrapper>
  );
}
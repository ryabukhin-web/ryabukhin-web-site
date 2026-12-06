import Image from 'next/image';
import Link from 'next/link';
import type { PostMeta } from '@/lib/content';
import s from './BlogCard.module.sass';

type BlogCardProps = {
  post: PostMeta;
};

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className={s.card}>
      <Link className={s.card__inner} href={`/blog/${post.slug}`}>
        {post.cover && (
          <div className={s.card__image}>
            <Image
              src={post.cover}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className={s.card__img}
            />
          </div>
        )}

        <div className={s.card__meta}>
          <time className={s.card__date} dateTime={post.date}>
            {formatDate(post.date)}
          </time>
          {post.tags?.length ? (
            <span className={s.card__tags}>{post.tags.slice(0, 2).join(' · ')}</span>
          ) : null}
        </div>

        <h3 className={s.card__title}>{post.title}</h3>

        {post.description && <p className={s.card__text}>{post.description}</p>}
      </Link>
    </article>
  );
}
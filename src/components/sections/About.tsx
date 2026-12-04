import Image from 'next/image';
import Link from 'next/link';
import { Section } from '@/components/ui/Section';
import { about } from '@/lib/site';
import s from './About.module.sass';

export function About() {
  return (
    <Section as="article" id="about" title="Об авторе" theme="default">
      <div className={s.about}>
        <div className={s.about__content}>
          {about.paragraphs.map((paragraph, i) => (
            <p key={i} className={s.about__text}>
              {paragraph}
            </p>
          ))}

          <Link className={s.about__link} href="/about">
            <span>Подробнее</span>
          </Link>
        </div>

        <div className={s.about__media}>
          <Image
            className={s.about__image}
            src="/images/logo.png"
            alt="Никита Рябухин"
            width={400}
            height={400}
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
      </div>
    </Section>
  );
}
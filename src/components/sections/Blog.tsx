import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Grid } from "@/components/ui/Grid";
import { BlogCard } from "@/components/cards/BlogCard";
import { getLatestPosts } from "@/lib/content";
import s from "./Blog.module.sass";

export function Blog() {
  const posts = getLatestPosts(3);

  if (!posts.length) return null;

  return (
    <Section
      id="blog"
      title="Блог"
      theme="muted"
      action={
        <Link className={s["all-posts-link"]} href="/blog">
          <span className={s["all-posts-link__text"]}>Перейти в блог</span>
          <span className={s["all-posts-link__icon"]} aria-hidden="true">
            →
          </span>
        </Link>
      }
    >
      <Grid columns={3} gap="lg">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </Grid>

      <div className={s.blog__more}>
        <Link className={s["all-posts-link"]} href="/blog">
          <span className={s["all-posts-link__text"]}>Все записи</span>
          <span className={s["all-posts-link__icon"]} aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </Section>
  );
}

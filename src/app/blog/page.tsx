import { Section } from '@/components/ui/Section';
import { Grid } from '@/components/ui/Grid';
import { BlogCard } from '@/components/cards/BlogCard';
import { getAllPosts } from '@/lib/content';

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <Section title="Блог">
      <Grid columns={3} gap="lg">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </Grid>
    </Section>
  );
}
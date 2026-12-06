import { Hero } from '@/components/sections/Hero';
import { Stack } from '@/components/sections/Stack';
import { About } from '@/components/sections/About';
import { Projects } from '@/components/sections/Projects';
import { Blog } from '@/components/sections/Blog';

{/* import { Experience } from '@/components/sections/Experience';
import { Projects } from '@/components/sections/Projects';
import { LatestPosts } from '@/components/sections/LatestPosts';
import { Contacts } from '@/components/sections/Contacts'; */}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stack />
      <About />
      <Projects />
      <Blog />
      {/* <Experience /> <Projects /> <LatestPosts /> <Contacts /> */}
    </>
  );
}

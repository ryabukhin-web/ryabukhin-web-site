import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const CONTENT_DIR = path.join(process.cwd(), "content");
const PUBLIC_DIR = path.join(process.cwd(), "public");

// ---------- Типы ----------
export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  description?: string;
  tags?: string[];
  cover?: string;
  draft?: boolean;
};

export type ProjectMeta = PostMeta & {
  stack?: string[];
  role?: string;
  demo?: string;
  repo?: string;
  featured?: boolean;
  results?: string[];
  gallery?: string[];
};

// ---------- Утилиты ----------
function listFiles(type: "posts" | "projects"): string[] {
  const dir = path.join(CONTENT_DIR, type);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f));
}

function readMeta<T>(
  type: "posts" | "projects",
  file: string,
): T & { slug: string } {
  const slug = file.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(CONTENT_DIR, type, file), "utf8");
  const { data } = matter(raw);
  return { slug, ...(data as T) };
}

function publicFileExists(url?: string): boolean {
  if (!url) return false;
  if (!url.startsWith("/")) return false;
  const filePath = path.join(PUBLIC_DIR, url);
  if (!filePath.startsWith(PUBLIC_DIR)) return false;
  try {
    return fs.existsSync(filePath) && fs.statSync(filePath).isFile();
  } catch {
    return false;
  }
}

function normalizeImage(url?: string): string | undefined {
  if (!url) return undefined;
  if (/^https?:\/\//.test(url)) return url;
  return publicFileExists(url) ? url : undefined;
}

function normalizeImageList(list?: string[]): string[] {
  if (!Array.isArray(list)) return [];
  return list.map(normalizeImage).filter((x): x is string => Boolean(x));
}

function normalizePostMeta<T extends PostMeta>(meta: T): T {
  return {
    ...meta,
    cover: normalizeImage(meta.cover),
  };
}

function normalizeProjectMeta<T extends ProjectMeta>(meta: T): T {
  return {
    ...meta,
    cover: normalizeImage(meta.cover),
    gallery: normalizeImageList(meta.gallery),
  };
}

// ---------- Посты ----------
export function getAllPosts(): PostMeta[] {
  return listFiles("posts")
    .map((file) => normalizePostMeta(readMeta<Omit<PostMeta, "slug">>("posts", file)))
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getLatestPosts(limit = 3): PostMeta[] {
  return getAllPosts().slice(0, limit);
}

export async function getPostBySlug(slug: string) {
  const file = listFiles("posts").find((f) => f.replace(/\.mdx?$/, "") === slug);
  if (!file) return null;

  const raw = fs.readFileSync(path.join(CONTENT_DIR, "posts", file), "utf8");
  const { data, content } = matter(raw);
  const processed = await remark().use(html).process(content);

  return {
    slug,
    meta: normalizePostMeta({ slug, ...(data as Omit<PostMeta, "slug">) }),
    html: processed.toString(),
  };
}

// ---------- Проекты ----------
export function getAllProjects(): ProjectMeta[] {
  return listFiles("projects")
    .map((file) => normalizeProjectMeta(readMeta<Omit<ProjectMeta, "slug">>("projects", file)))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getProjectBySlug(slug: string) {
  const file = listFiles("projects").find((f) => f.replace(/\.mdx?$/, "") === slug);
  if (!file) return null;

  const raw = fs.readFileSync(path.join(CONTENT_DIR, "projects", file), "utf8");
  const { data, content } = matter(raw);
  const processed = await remark().use(html).process(content);

  return {
    slug,
    meta: normalizeProjectMeta({ slug, ...(data as Omit<ProjectMeta, "slug">) }),
    html: processed.toString(),
  };
}

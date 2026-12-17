import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const PROGETTI_DIR = path.join(process.cwd(), "src", "content", "progetti");

export type GalleryItem = {
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  status: string;
  order: number;
  cover: string;
  coverAlt: string;
  gallery: GalleryItem[];
  links: ProjectLink[];
  content: string;
};

/**
 * Legge tutti i progetti da src/content/progetti/*.mdx, ordinati per `order`.
 */
export function getAllProjects(): Project[] {
  if (!fs.existsSync(PROGETTI_DIR)) return [];

  return fs
    .readdirSync(PROGETTI_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => readProject(file.replace(/\.mdx$/, "")))
    .filter((project): project is Project => project !== null)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export function getProject(slug: string): Project | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  return readProject(slug);
}

function readProject(slug: string): Project | null {
  const file = path.join(PROGETTI_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;

  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: String(data.title ?? slug),
    tagline: String(data.tagline ?? ""),
    category: String(data.category ?? "Progetto"),
    year: String(data.year ?? ""),
    role: String(data.role ?? ""),
    status: String(data.status ?? ""),
    order: Number(data.order ?? 999),
    cover: String(data.cover ?? ""),
    coverAlt: String(data.coverAlt ?? data.title ?? ""),
    gallery: Array.isArray(data.gallery) ? (data.gallery as GalleryItem[]) : [],
    links: Array.isArray(data.links) ? (data.links as ProjectLink[]) : [],
    content,
  };
}

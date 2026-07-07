import { promises as fs } from "fs";
import path from "path";

export type Article = {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  body: string;
  coverImage: string;
  author: string;
  publishedAt: string;
  readMinutes: number;
};

const DATA_FILE = path.join(process.cwd(), "data", "articles.json");

async function readAll(): Promise<Article[]> {
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  return JSON.parse(raw) as Article[];
}

async function writeAll(articles: Article[]) {
  await fs.writeFile(DATA_FILE, JSON.stringify(articles, null, 2), "utf-8");
}

export function slugify(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function getArticles(): Promise<Article[]> {
  const all = await readAll();
  return all.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  const all = await readAll();
  return all.find((a) => a.slug === slug);
}

export async function getArticleById(id: string): Promise<Article | undefined> {
  const all = await readAll();
  return all.find((a) => a.id === id);
}

export async function createArticle(input: Omit<Article, "id" | "slug"> & { slug?: string }) {
  const all = await readAll();
  const id = Date.now().toString();
  const baseSlug = input.slug?.trim() ? slugify(input.slug) : slugify(input.title);
  let slug = baseSlug;
  let n = 1;
  while (all.some((a) => a.slug === slug)) {
    slug = `${baseSlug}-${n++}`;
  }
  const article: Article = { ...input, id, slug };
  all.push(article);
  await writeAll(all);
  return article;
}

export async function updateArticle(id: string, input: Partial<Article>) {
  const all = await readAll();
  const idx = all.findIndex((a) => a.id === id);
  if (idx === -1) return undefined;
  all[idx] = { ...all[idx], ...input };
  await writeAll(all);
  return all[idx];
}

export async function deleteArticle(id: string) {
  const all = await readAll();
  const next = all.filter((a) => a.id !== id);
  await writeAll(next);
  return next.length !== all.length;
}

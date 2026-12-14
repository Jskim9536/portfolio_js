import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

export type Post = { slug: string; title: string; description: string; publishedAt: string; publishedTime?: string; updatedAt?: string; image?: string; imageAlt?: string; tags: string[]; bodyFormat?: "mdx" | "plain"; content: string };
export type PostSummary = Omit<Post, "content">;
const postsDirectory = path.join(process.cwd(), "content/blog");
const validSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function requiredText(value: unknown, field: string, slug: string): string {
  if (typeof value !== "string" || !value.trim()) throw new Error(`${slug}: ${field} must be a nonempty string`);
  return value.trim();
}
function dateString(value: unknown, field: string, slug: string): string {
  const text = requiredText(value, field, slug);
  const parsed = new Date(`${text}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text) || Number.isNaN(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== text) {
    throw new Error(`${slug}: ${field} must be a valid YYYY-MM-DD date`);
  }
  return text;
}

export async function getPost(slug: string, directory = postsDirectory): Promise<Post | undefined> {
  if (!validSlug.test(slug)) return undefined;
  let raw: string;
  try { raw = await readFile(path.join(directory, `${slug}.mdx`), "utf8"); }
  catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined; throw error; }
  const { data, content } = matter(raw);
  if (data.draft !== undefined && typeof data.draft !== "boolean") throw new Error(`${slug}: draft must be true or false`);
  if (data.draft === true) return undefined;
  const bodyFormat = data.bodyFormat ?? "mdx";
  if (bodyFormat !== "mdx" && bodyFormat !== "plain") throw new Error(`${slug}: bodyFormat must be mdx or plain`);
  const title = requiredText(data.title, "title", slug);
  const description = requiredText(data.description, "description", slug);
  const publishedAt = dateString(data.publishedAt, "publishedAt", slug);
  const publishedTime = data.publishedTime === undefined ? undefined : requiredText(data.publishedTime, "publishedTime", slug);
  if (publishedTime && (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?\+09:00$/.test(publishedTime) || publishedTime.slice(0, 10) !== publishedAt || Number.isNaN(Date.parse(publishedTime)))) throw new Error(`${slug}: publishedTime must match publishedAt and include +09:00`);
  const updatedAt = data.updatedAt === undefined ? undefined : dateString(data.updatedAt, "updatedAt", slug);
  if (updatedAt && updatedAt < publishedAt) throw new Error(`${slug}: updatedAt cannot precede publishedAt`);
  const image = data.image === undefined ? undefined : requiredText(data.image, "image", slug);
  if (image && (!image.startsWith("/blog/") || image.includes("..") || /[?#\\]/.test(image))) throw new Error(`${slug}: image must be a local /blog/ path`);
  const imageAlt = image ? requiredText(data.imageAlt, "imageAlt", slug) : undefined;
  const tags: unknown = data.tags ?? [];
  if (!Array.isArray(tags) || !tags.every(tag => typeof tag === "string" && tag.trim())) throw new Error(`${slug}: tags must be a list of strings`);
  return { slug, title, description, publishedAt, publishedTime, updatedAt, image, imageAlt, tags: tags as string[], bodyFormat, content };
}

export async function getPosts(directory = postsDirectory): Promise<Post[]> {
  const files = await readdir(directory);
  const posts = await Promise.all(files.filter(file => file.endsWith(".mdx")).map(file => {
    const slug = file.slice(0, -4);
    if (!validSlug.test(slug)) throw new Error(`Invalid post filename: ${file}; use lowercase words separated by hyphens`);
    return getPost(slug, directory);
  }));
  return posts.filter((post): post is Post => post !== undefined).sort((a, b) => Date.parse(b.publishedTime ?? `${b.publishedAt}T00:00:00+09:00`) - Date.parse(a.publishedTime ?? `${a.publishedAt}T00:00:00+09:00`) || a.slug.localeCompare(b.slug));
}

export async function getPostSummaries(): Promise<PostSummary[]> {
  return (await getPosts()).map(({ content, ...summary }) => { void content; return summary; });
}

export function formatPostDate(value: string): string {
  return new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeZone: "Asia/Seoul" }).format(new Date(`${value}T00:00:00Z`));
}

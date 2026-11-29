import { XMLParser } from "fast-xml-parser";
import { site } from "../site.config";

export type Post = { title: string; url: string; date: Date; summary: string };

// Fetches posts from the Substack RSS feed at build time.
// Returns an empty list (never fails the build) if no handle is set or the feed is unreachable.
export async function getPosts(limit = 50): Promise<Post[]> {
  if (!site.substackHandle) return [];
  try {
    const res = await fetch(`https://${site.substackHandle}.substack.com/feed`);
    if (!res.ok) return [];
    const xml = new XMLParser().parse(await res.text());
    const items = [xml?.rss?.channel?.item ?? []].flat();
    return items.slice(0, limit).map((item: Record<string, string>) => ({
      title: item.title,
      url: item.link,
      date: new Date(item.pubDate),
      summary: String(item.description ?? "")
        .replace(/<[^>]+>/g, "")
        .trim(),
    }));
  } catch {
    return [];
  }
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

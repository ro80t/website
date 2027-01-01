import type { APIContext } from "astro";

import { SITE_DESCRIPTION, SITE_NAME } from "../consts";
import { getFeedItems } from "../lib/feed";

export async function GET(context: APIContext) {
  const items = await getFeedItems(context.site!);
  const home = new URL(import.meta.env.BASE_URL, context.site).toString();

  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    home_page_url: home,
    feed_url: new URL("feed.json", home).toString(),
    language: "ja",
    authors: [{ name: SITE_NAME }],
    items: items.map((item) => ({
      id: item.link,
      url: item.link,
      title: item.title,
      summary: item.description,
      content_text: item.description,
      date_published: item.pubDate.toISOString(),
      date_modified: item.updatedDate.toISOString(),
      tags: item.tags
    }))
  };

  return new Response(JSON.stringify(feed), {
    headers: { "Content-Type": "application/feed+json; charset=utf-8" }
  });
}

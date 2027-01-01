import rss from "@astrojs/rss";
import type { APIContext } from "astro";

import { SITE_DESCRIPTION, SITE_NAME } from "../consts";
import { getFeedItems } from "../lib/feed";

export async function GET(context: APIContext) {
  const items = await getFeedItems(context.site!);
  return rss({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    site: context.site!,
    items: items.map(({ title, link, description, pubDate, tags }) => ({
      title,
      link,
      description,
      pubDate,
      categories: tags
    })),
    customData: "<language>ja</language>"
  });
}

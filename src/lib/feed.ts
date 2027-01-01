import { getCollection } from "astro:content";

import { SITE_DESCRIPTION } from "../consts";
import { excerptFromHtml } from "./excerpt";

/** Non-draft articles, newest first, shaped for the RSS/Atom feeds. */
export async function getFeedItems(site: URL) {
  const articles = await getCollection("articles", ({ data }) => !data.draft);
  return articles
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
    .map(({ id, data, rendered }) => ({
      title: data.title,
      // Stub entries (`url` set) point readers straight at the cross-posted original.
      link: data.url ?? new URL(`${import.meta.env.BASE_URL}articles/${id}`, site).toString(),
      description: data.description ?? excerptFromHtml(rendered?.html) ?? SITE_DESCRIPTION,
      pubDate: data.pubDate,
      updatedDate: data.updatedDate,
      tags: data.tags
    }));
}

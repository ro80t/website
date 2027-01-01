import type { APIContext } from "astro";

import { SITE_DESCRIPTION, SITE_NAME } from "../consts";
import { getFeedItems } from "../lib/feed";

const escapeXml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]!
  );

export async function GET(context: APIContext) {
  const items = await getFeedItems(context.site!);
  const home = new URL(import.meta.env.BASE_URL, context.site).toString();
  const self = new URL("atom.xml", home).toString();
  const updated = items.reduce(
    (latest, { updatedDate }) => (updatedDate > latest ? updatedDate : latest),
    new Date(0)
  );

  const entries = items
    .map(
      (item) => `  <entry>
    <title>${escapeXml(item.title)}</title>
    <link href="${escapeXml(item.link)}"/>
    <id>${escapeXml(item.link)}</id>
    <published>${item.pubDate.toISOString()}</published>
    <updated>${item.updatedDate.toISOString()}</updated>
    <summary>${escapeXml(item.description)}</summary>
${item.tags.map((tag) => `    <category term="${escapeXml(tag)}"/>\n`).join("")}  </entry>`
    )
    .join("\n");

  const body = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="ja">
  <title>${escapeXml(SITE_NAME)}</title>
  <subtitle>${escapeXml(SITE_DESCRIPTION)}</subtitle>
  <link href="${escapeXml(home)}"/>
  <link rel="self" href="${escapeXml(self)}"/>
  <id>${escapeXml(home)}</id>
  <updated>${updated.toISOString()}</updated>
  <author><name>${escapeXml(SITE_NAME)}</name></author>
${entries}
</feed>
`;
  return new Response(body, { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } });
}

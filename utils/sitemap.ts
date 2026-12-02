import { APIRequestContext } from '@playwright/test';

/** Returns every <loc> URL from /sitemap.xml. */
export async function getSitemapUrls(request: APIRequestContext): Promise<string[]> {
  const response = await request.get('/sitemap.xml');
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

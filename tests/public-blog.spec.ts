import { test, expect } from '@playwright/test';
import { getSitemapUrls } from '../utils/sitemap';

test.describe('Blog', () => {
  test('every blog post listed in the sitemap returns 200', async ({ request }) => {
    const posts = await test.step('Collect blog posts from sitemap.xml', async () => {
      const urls = await getSitemapUrls(request);
      const paths = urls.map((url) => new URL(url).pathname).filter((path) => path.startsWith('/blog/'));
      return [...new Set(paths)];
    });
    expect(posts.length, 'sitemap contains blog posts').toBeGreaterThan(0);

    await test.step(`Open ${posts.length} posts`, async () => {
      for (const path of posts) {
        const response = await request.get(path);
        // soft: report every broken post, not just the first one
        expect.soft(response.status(), `status of ${path}`).toBe(200);
      }
    });
  });
});

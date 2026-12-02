import { test, expect } from '@playwright/test';

test.describe('Public API', () => {
  test('request without an API key returns 401 JSON', { tag: '@smoke' }, async ({ request }) => {
    const response = await request.get('/api/v1/translations', { headers: { Accept: 'application/json' } });
    expect(response.status(), 'access denied without API key').toBe(401);
    expect(response.headers()['content-type'], 'JSON response').toContain('json');
  });
});

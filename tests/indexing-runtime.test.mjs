import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';

test('Cloudflare runtime rewrites HTML per hostname without redirects or touching binary assets', async () => {
  const bundled = await build({ entryPoints: ['src/worker.mjs'], bundle: true, write: false, format: 'esm', platform: 'node', external: ['node:*', 'cloudflare:*', 'pg-native'], banner: { js: "import { createRequire } from 'node:module'; const require = createRequire('file:///worker.js');" } });
  const mf = new Miniflare(convertV4MiniflareOptions({
    modules: true, script: bundled.outputFiles[0].text, compatibilityFlags: ['nodejs_compat'], compatibilityDate: '2026-10-17',
    serviceBindings: {
      ASSETS: async request => {
        const path = new URL(request.url).pathname;
        if (path === '/brand/logo.svg') return new Response('<svg/>', { headers: { 'Content-Type': 'image/svg+xml', ETag: 'asset-tag' } });
        const page = path === '/privacy/' ? '/privacy/' : '/';
        return new Response(`<!doctype html><link rel="canonical" href="${page}"><meta property="og:url" content="${page}"><link rel="sitemap" href="/sitemap-index.xml">`, { headers: { 'Content-Type': 'text/html', ETag: 'shared-build-tag' } });
      },
    },
  }));
  try {
    for (const origin of ['https://swoovr.com']) {
      for (const path of ['/', '/privacy/']) {
        const response = await mf.dispatchFetch(origin + path);
        assert.equal(response.status, 200); assert.equal(response.headers.has('location'), false);
        assert.equal(response.headers.has('etag'), false);
        const html = await response.text();
        assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`));
        assert.ok(html.includes(`property="og:url" content="${origin}${path}"`));
        assert.ok(html.includes(`rel="sitemap" href="${origin}/sitemap-index.xml"`));
      }
    }
    const image = await mf.dispatchFetch('https://swoovr.com/brand/logo.svg');
    assert.equal(await image.text(), '<svg/>'); assert.equal(image.headers.get('etag'), 'asset-tag');
  } finally { await mf.dispose(); }
});

test('built public pages have corporate canonical metadata', () => {
  const routes = JSON.parse(readFileSync('src/data/published-routes.json','utf8'));
  for (const { path: route } of routes) {
    const html = readFileSync(`dist${route}index.html`,'utf8');
    assert.ok(html.includes(`rel="canonical" href="https://swoovr.com${route}"`),route);
    assert.ok(!html.includes('Draft preview'),route);
    assert.ok(html.includes('property="og:image" content="https://swoovr.com/brand/og-image.png"'),route);
    assert.ok(html.includes('name="twitter:card" content="summary_large_image"'),route);
  }
});

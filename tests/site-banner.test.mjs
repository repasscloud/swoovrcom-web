import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
import { bannerSource, parseBanner, readBanner } from '../src/site-banner.mjs';

const live = (body, init = {}) => new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8' }, ...init });

test('the banner source comes from site.config.json, can be overridden or switched off, and is never an insecure remote URL', () => {
  const configured = JSON.parse(readFileSync('site.config.json', 'utf8')).siteBanner.apiBaseUrl;
  // Off until the owner sets the production API origin: a UAT banner must never reach the public site.
  assert.equal(configured, '');
  assert.equal(bannerSource({}), null);
  assert.equal(bannerSource({ SITE_BANNER_API_URL: 'https://api.example.test' }), 'https://api.example.test/api/site-banner?placement=website');
  assert.equal(bannerSource({ SITE_BANNER_API_URL: 'http://localhost:5080' }), 'http://localhost:5080/api/site-banner?placement=website');
  for (const off of ['', 'not a url', 'http://api.example.test', 'https://user:secret@api.example.test', 'https://api.example.test/?x=1', 'ftp://api.example.test'])
    assert.equal(bannerSource({ SITE_BANNER_API_URL: off }), null, off);
});

test('only plain text of 1 to 200 characters with a known tone is a banner', () => {
  assert.deepEqual(parseBanner({ text: '  Maintenance tonight from 10pm. ', tone: 'warning' }), { text: 'Maintenance tonight from 10pm.', tone: 'warning' });
  for (const tone of ['info', 'warning', 'critical']) assert.equal(parseBanner({ text: 'Hello', tone })?.tone, tone);
  for (const bad of [null, [], 'text', {}, { text: '', tone: 'info' }, { text: '   ', tone: 'info' }, { text: 'x'.repeat(201), tone: 'info' },
    { text: 'Line\nbreak', tone: 'info' }, { text: 'Hello', tone: 'pink' }, { text: 42, tone: 'info' }, { text: 'Hello' }])
    assert.equal(parseBanner(bad), null, JSON.stringify(bad));
  assert.equal(parseBanner({ text: 'x'.repeat(200), tone: 'info' })?.text.length, 200);
});

test('no banner when none is live, the API fails, answers oddly or is slow', async () => {
  const env = { SITE_BANNER_API_URL: 'https://api.example.test' };
  let asked;
  assert.deepEqual(await readBanner(env, async (url, init) => { asked = { url, init }; return live({ text: 'Hi', tone: 'info' }); }), { text: 'Hi', tone: 'info' });
  assert.equal(asked.url, 'https://api.example.test/api/site-banner?placement=website');
  assert.equal(asked.init.cf.cacheTtl, 60); assert.ok(asked.init.signal instanceof AbortSignal);
  assert.equal(await readBanner(env, async () => new Response(null, { status: 204 })), null);
  assert.equal(await readBanner(env, async () => live({ text: 'Hi', tone: 'info' }, { status: 500 })), null);
  assert.equal(await readBanner(env, async () => new Response('<b>Hi</b>', { status: 200, headers: { 'Content-Type': 'text/html' } })), null);
  assert.equal(await readBanner(env, async () => new Response('{', { status: 200, headers: { 'Content-Type': 'application/json' } })), null);
  assert.equal(await readBanner(env, async () => { throw new TypeError('network'); }), null);
  assert.equal(await readBanner(env, (url, init) => new Promise((_, reject) => init.signal.addEventListener('abort', () => reject(init.signal.reason)))), null);
  let called = false;
  assert.equal(await readBanner({ SITE_BANNER_API_URL: '' }, async () => { called = true; return live({ text: 'Hi', tone: 'info' }); }), null);
  assert.equal(called, false, 'switched off: no request');
});

test('Cloudflare runtime writes the banner into the front page slot as text, or removes the slot', async () => {
  const bundled = await build({ entryPoints: ['src/worker.mjs'], bundle: true, write: false, format: 'esm', platform: 'node', external: ['node:*', 'cloudflare:*', 'pg-native'], banner: { js: "import { createRequire } from 'node:module'; const require = createRequire('file:///worker.js');" } });
  let answer = () => new Response(null, { status: 204 }); let requests = 0;
  const mf = new Miniflare(convertV4MiniflareOptions({
    modules: true, script: bundled.outputFiles[0].text, compatibilityFlags: ['nodejs_compat'], compatibilityDate: '2026-10-17',
    bindings: { SITE_BANNER_API_URL: 'https://api.example.test' },
    outboundService: async request => { requests++; assert.equal(new URL(request.url).pathname + new URL(request.url).search, '/api/site-banner?placement=website'); return answer(); },
    serviceBindings: {
      ASSETS: async request => {
        const front = new URL(request.url).pathname === '/';
        return new Response(`<!doctype html><link rel="canonical" href="/"><body>${front ? '<div class="site-banner" data-site-banner hidden></div>' : ''}<header>Swoovr</header></body>`,
          { headers: { 'Content-Type': 'text/html' } });
      },
    },
  }));
  try {
    const page = async (path = '/') => (await mf.dispatchFetch('https://swoovr.com' + path)).text();
    answer = () => live({ text: 'Back soon <script>alert(1)</script> & more', tone: 'critical' });
    let html = await page();
    assert.match(html, /<div class="site-banner" data-site-banner data-tone="critical" role="region" aria-label="Announcement"><p class="site-banner-text">Back soon &lt;script&gt;alert\(1\)&lt;\/script&gt; &amp; more<\/p><\/div><header>/);
    assert.ok(html.includes('rel="canonical" href="https://swoovr.com/"'), 'the other rewrites still apply');
    for (const none of [() => new Response(null, { status: 204 }), () => new Response('down', { status: 503 }), () => live({ text: 'Hi', tone: 'pink' })]) {
      answer = none;
      html = await page();
      assert.ok(!html.includes('data-site-banner'), 'no banner: the slot is removed');
      assert.ok(html.includes('<header>Swoovr</header>'));
    }
    const before = requests;
    await page('/privacy/');
    assert.equal(requests, before, 'pages without the slot never ask the API');
  } finally { await mf.dispose(); }
});

test('the built front page has an empty, hidden slot before the page content', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  assert.match(html, /<div class="site-banner" data-site-banner hidden><\/div>\s*<div class="landing">/);
});

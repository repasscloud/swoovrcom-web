// Swoovr issue 595 (part 3 of 588, swoovr D445): the front page shows the site banner an Admin switched on for the website.
// The Worker reads the Swoovr API's public GET /api/site-banner?placement=website at the edge and writes the banner into
// the page's [data-site-banner] slot before the HTML reaches the browser, so there's no layout shift, no browser script
// and no cross-origin request from visitors. A failed, slow or malformed read leaves the slot out and the page as it is.
import config from '../site.config.json' with { type: 'json' };

export const TONES = new Set(['info', 'warning', 'critical']);
export const TEXT_MAX = 200; // SiteBannerPolicy.TextMax in the Swoovr API
const DEFAULT_TIMEOUT_MS = 1000;

/** The configured API origin: the SITE_BANNER_API_URL Worker variable when set ('' switches the banner off), else site.config.json. */
export function bannerSource(env = {}) {
  const configured = typeof env.SITE_BANNER_API_URL === 'string' ? env.SITE_BANNER_API_URL : config.siteBanner?.apiBaseUrl;
  if (!configured) return null;
  let base;
  try { base = new URL(configured); } catch { return null; }
  const local = ['localhost', '127.0.0.1'].includes(base.hostname);
  if (base.protocol !== 'https:' && !(local && base.protocol === 'http:')) return null;
  if (base.username || base.password || base.search || base.hash) return null;
  return new URL('/api/site-banner?placement=website', base).href;
}

/** The API's answer, checked: plain text of 1–200 characters with no control characters, and a known tone. Anything else is no banner. */
export function parseBanner(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const text = typeof value.text === 'string' ? value.text.trim() : '';
  if (!text || text.length > TEXT_MAX || /[\u0000-\u001f\u007f-\u009f]/.test(text)) return null;
  return TONES.has(value.tone) ? { text, tone: value.tone } : null;
}

/**
 * Reads the live website banner, or null. 204 (none live), any other status, a timeout or a network error are all null.
 * The API sends Cache-Control: public, max-age=60; the edge keeps the answer for the same minute.
 */
export async function readBanner(env = {}, fetchImpl = fetch) {
  const url = bannerSource(env);
  if (!url) return null;
  const timeout = Number(config.siteBanner?.timeoutMs) > 0 ? Number(config.siteBanner.timeoutMs) : DEFAULT_TIMEOUT_MS;
  // An explicit timer rather than AbortSignal.timeout(): Node 22's version is unref'd, so a pending read doesn't keep the
  // process alive and the test runner cancels it. Cleared in finally so a quick answer leaves no timer behind.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new DOMException('The site banner read timed out.', 'TimeoutError')), timeout);
  try {
    const response = await fetchImpl(url, { headers: { Accept: 'application/json' }, signal: controller.signal, cf: { cacheTtl: 60 } });
    if (response.status !== 200 || !response.headers.get('content-type')?.includes('application/json')) return null;
    const body = await response.text();
    return body.length > 4096 ? null : parseBanner(JSON.parse(body));
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * The HTMLRewriter handler for the front page's slot. The read starts when the slot is reached (only pages that have one
 * pay for it). The text is set as text, never HTML. The slot is a labelled region, not a live region: it is part of the
 * page as it loads, and it can't be dismissed.
 */
export function bannerSlot(env, fetchImpl = fetch) {
  return {
    async element(element) {
      const banner = await readBanner(env, fetchImpl);
      if (!banner) { element.remove(); return; }
      element.removeAttribute('hidden');
      element.setAttribute('data-tone', banner.tone);
      element.setAttribute('role', 'region');
      element.setAttribute('aria-label', 'Announcement');
      element.setInnerContent('');
      element.append('<p class="site-banner-text">', { html: true });
      element.append(banner.text);
      element.append('</p>', { html: true });
    },
  };
}

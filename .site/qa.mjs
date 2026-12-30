// Checks the generated site before a PR — no dependencies (Node ≥ 18). Run after `node .site/build.mjs`:
//   node .site/qa.mjs              every page in /en/ /ca/ /es/, the gateway, the 404, the sitemap
//   node .site/qa.mjs --example    also renders .site/cases/_example.mjs (all case blocks) into .qa/example/ and checks it
//   node .site/qa.mjs --shots      also takes desktop + phone screenshots of the case pages into .qa/shots/
//                                  (needs Playwright: PW=<path>/playwright/index.mjs, as og.mjs; CHR=<chrome> if needed)
//   node .site/qa.mjs --html       also runs html-validate when it is installed (HV=<path>/html-validate/dist/cjs/index.js)
// Exits with 1 when something is wrong, listing every problem with its file.
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'node:http';
import { SITE, LANGS } from './lib.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = new Set(process.argv.slice(2));
const errors = [], warns = [];
const err = (f, m) => errors.push(`${relative(ROOT, f)}: ${m}`);
const warn = (f, m) => warns.push(`${relative(ROOT, f)}: ${m}`);

const walk = d => readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : n === 'index.html' ? [p] : []; });
const pages = LANGS.flatMap(l => walk(join(ROOT, l)));
const extra = [];

// --example: render the reference case to .qa/example/<lang>/work/example/index.html.
if (arg.has('--example')) {
  const { register, validate } = await import('./cases.mjs');
  const k = { file: '_example.mjs', ...(await import('./cases/_example.mjs')).default };
  validate(k); register(k);
  const { caseKit } = await import('./pages/casekit.mjs');
  const V = new Proxy({}, { get: () => 'qa' }); // cache-busting hashes don't matter here
  for (const lang of LANGS) {
    const f = join(ROOT, '.qa/example', lang, 'work/example/index.html');
    mkdirSync(dirname(f), { recursive: true });
    writeFileSync(f, caseKit({ lang, page: 'example', kind: 'work', V }, k));
    extra.push(f);
  }
}

// An internal URL ("/en/work/", "/assets/x.webp?v=1") → the file Cloudflare Pages would serve.
const target = u => {
  let p = decodeURIComponent(u.split(/[?#]/)[0]);
  if (p.endsWith('/')) p += 'index.html';
  return join(ROOT, p);
};
const exampleUrl = u => /^\/(en|ca|es)\/work\/example\/$/.test(u.split(/[?#]/)[0]);

const ids = new Map();
for (const f of [...pages, ...extra]) {
  const html = readFileSync(f, 'utf8');
  const isExample = f.includes('/.qa/');
  const lang = relative(isExample ? join(ROOT, '.qa/example') : ROOT, f).split('/')[0];
  const path = '/' + relative(isExample ? join(ROOT, '.qa/example') : ROOT, f).replace(/index\.html$/, '');
  const m = (re, i = 1) => (html.match(re) || [])[i];

  if (m(/<html lang="([^"]+)"/) !== lang) err(f, `<html lang> is not "${lang}"`);
  if ((html.match(/<title>/g) || []).length !== 1 || !m(/<title>([^<]+)<\/title>/)?.trim()) err(f, 'needs exactly one non-empty <title>');
  if (!m(/<meta name="description" content="([^"]+)"/)) err(f, 'meta description missing');
  if (m(/<link rel="canonical" href="([^"]+)"/) !== SITE + path) err(f, `canonical is not ${SITE + path}`);
  for (const l of [...LANGS, 'x-default']) if (!html.includes(`hreflang="${l}"`)) err(f, `hreflang ${l} missing`);
  const h1 = (html.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) err(f, `${h1} <h1> (should be 1)`);
  if ((html.match(/id="contact"/g) || []).length !== 1) err(f, 'needs exactly one id="contact"');
  const seen = new Set();
  for (const [, id] of html.matchAll(/\sid="([^"]+)"/g)) { if (seen.has(id)) err(f, `duplicate id="${id}"`); seen.add(id); }
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(tag)) err(f, `<img> without alt: ${tag.slice(0, 90)}`);
  for (const [, j] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(j); } catch { err(f, 'JSON-LD does not parse'); } }
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');
  for (const bad of ['undefined', 'NaN', '[object Object]', '[XX]']) if (text.includes(bad)) err(f, `contains "${bad}"`);
  // Internal links and files: href, src, srcset, data-src, data-poster, poster, CSS url().
  const urls = new Set();
  for (const [, , u] of html.matchAll(/(href|src|data-src|data-poster|poster)="(\/(?!\/)[^"]*)"/g)) urls.add(u);
  for (const [, s] of html.matchAll(/srcset="([^"]+)"/g)) s.split(',').map(x => x.trim().split(' ')[0]).filter(u => u.startsWith('/')).forEach(u => urls.add(u));
  for (const [, u] of html.matchAll(/url\(['"]?(\/[^'")]+)['"]?\)/g)) urls.add(u);
  for (const u of urls) {
    if (isExample && exampleUrl(u)) continue;
    if (!existsSync(target(u))) err(f, `broken link or file: ${u}`);
  }
  if (!isExample) ids.set(path, lang);
}

// Same pages in every language; sitemap ↔ pages.
const byPath = new Set([...ids.keys()]);
for (const p of byPath) for (const l of LANGS) { const q = p.replace(/^\/(en|ca|es)\//, `/${l}/`); if (!byPath.has(q)) err(join(ROOT, p), `has no ${l.toUpperCase()} version (${q})`); }
const sm = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8');
const locs = new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x => x[1]));
for (const p of byPath) if (!locs.has(SITE + p)) err(join(ROOT, 'sitemap.xml'), `missing ${p}`);
for (const l of locs) if (l.startsWith(SITE + '/') && !existsSync(target(l.slice(SITE.length)))) err(join(ROOT, 'sitemap.xml'), `lists a page that doesn't exist: ${l}`);
for (const f of ['index.html', '404.html', 'robots.txt', 'llms.txt', '_redirects', '_headers', 'site.webmanifest']) if (!existsSync(join(ROOT, f))) err(join(ROOT, f), 'missing');

// --html: html-validate, when installed.
if (arg.has('--html')) {
  try {
    const { HtmlValidate } = await import(process.env.HV || 'html-validate');
    const hv = new HtmlValidate({ extends: ['html-validate:recommended'], rules: { 'no-inline-style': 'off', 'long-title': 'off', 'no-trailing-whitespace': 'off', 'attribute-boolean-style': 'off', 'void-style': 'off', 'no-raw-characters': 'off', 'prefer-native-element': 'off', 'tel-non-breaking': 'off', 'no-redundant-role': 'off', 'element-permitted-content': 'off', 'heading-level': 'off', 'valid-id': 'off', 'wcag/h63': 'off', 'text-content': 'off', 'unique-landmark': 'off', 'no-implicit-button-type': 'off', 'attribute-empty-style': 'off' } });
    for (const f of [...pages, ...extra]) { const r = await hv.validateFile(f); for (const res of r.results) for (const x of res.messages) err(f, `html-validate ${x.ruleId}: ${x.message} (line ${x.line})`); }
  } catch (e) { warn(join(ROOT, '.site/qa.mjs'), `--html skipped: html-validate not found (${e.message.split('\n')[0]})`); }
}

// --shots: screenshots of every case page (and the example) at desktop and phone width, scrolled to the end so lazy images load.
if (arg.has('--shots')) {
  const MIME = { html: 'text/html', css: 'text/css', js: 'text/javascript', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml', mp4: 'video/mp4', woff2: 'font/woff2', avif: 'image/avif', ico: 'image/x-icon', json: 'application/json', webmanifest: 'application/manifest+json' };
  const srv = createServer((q, r) => {
    let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    let f = join(ROOT, p);
    if (!existsSync(f) && p.includes('/work/example/')) f = join(ROOT, '.qa/example', p);
    if (!existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': MIME[f.split('.').pop()] || 'application/octet-stream' }); r.end(readFileSync(f));
  }).listen(0);
  const port = srv.address().port;
  const pw = await import(process.env.PW || 'playwright'), { chromium } = pw.chromium ? pw : pw.default;
  const b = await chromium.launch({ executablePath: process.env.CHR || undefined });
  mkdirSync(join(ROOT, '.qa/shots'), { recursive: true });
  const targets = [...pages, ...extra].filter(f => /\/work\/[^/]+\/index\.html$/.test(f) && f.includes('/en/')).map(f => '/' + relative(f.includes('/.qa/') ? join(ROOT, '.qa/example') : ROOT, f).replace(/index\.html$/, ''));
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const ctx = await b.newContext({ viewport: vp, reducedMotion: 'reduce' });
    const pg = await ctx.newPage();
    const jsErr = [];
    pg.on('pageerror', e => jsErr.push(e.message));
    for (const u of targets) {
      jsErr.length = 0;
      await pg.goto(`http://localhost:${port}${u}`, { waitUntil: 'load' });
      await pg.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
      await pg.waitForTimeout(400);
      const over = await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      if (over) err(join(ROOT, u.slice(1), 'index.html'), `horizontal overflow at ${name} width`);
      for (const e of jsErr) err(join(ROOT, u.slice(1), 'index.html'), `JS error at ${name}: ${e}`);
      const file = join(ROOT, '.qa/shots', `${u.replace(/^\/|\/$/g, '').replace(/\//g, '_')}-${name}.png`);
      await pg.screenshot({ path: file, fullPage: true });
    }
    await ctx.close();
  }
  await b.close(); srv.close();
  console.log(`Screenshots: .qa/shots/ (${targets.length} pages × desktop + phone)`);
}

console.log(`${pages.length + extra.length} pages checked.`);
for (const w of warns) console.log('warning: ' + w);
if (errors.length) { console.log(`\n${errors.length} problem(s):`); for (const e of errors) console.log('  ' + e); process.exit(1); }
console.log('All good.');

// Template case studies: one data file per case in .site/cases/<slug>.mjs → a full case page in EN / CA / ES.
// Loading this module registers every case with the rest of the site:
//   the route (/<lang>/work/<slug>/), the project list (home carousel, Work index, llms.txt), the next-case
//   chain, the case-study JSON-LD (seo.mjs CASES) and, when its sector page has no case yet, the "proof" block there.
// The file format and the block library are documented in .site/cases/_example.mjs (files starting with "_" are
// not published). `node .site/newcase.mjs <slug>` starts a new one. The build stops with a clear message when a
// case is incomplete: a missing language, a placeholder left in, a file that doesn't exist.
import { readdirSync, existsSync } from 'node:fs';
import { ROUTES, LANGS, A } from './lib.mjs';
import { S, P, CHAIN, PROOF } from './data.mjs';
import { CASES } from './seo.mjs';

const ROOT = new URL('../', import.meta.url);
const DIR = new URL('./cases/', import.meta.url);
// Hand-made pages that are not sectors — a case can't link to these as its sector.
const NOT_SECTOR = ['home', 'studio', 'bunnker', 'relats', 'induktor', 'sectors', 'workidx', 'journal'];
const SERVICES = S.map(s => s.k);
// Text a case must never ship with (the method: no invented or unconfirmed figures, no leftovers).
// TODO / TBD only in capitals: Spanish "todo" (everything) is a real word.
const PLACEHOLDER = /\[XX\]|\bTODO\b|\bTBD\b|[Ll]orem ipsum/;

// Block types and the copy each one needs in every language (see _example.mjs).
export const BLOCKS = {
  about: ['whoL', 'who', 'defL', 'quote'],
  pillars: ['l', 'h', 'items'],
  videos: ['labels'],
  steps: ['items'],
  full: ['l', 'h', 'p'],
  carousel: ['l', 'h', 'alt'],
  masonry: ['l', 'h', 'alt'],
  grid: ['l', 'h', 'items'],
  image: ['l', 'h', 'alt'],
  system: ['l', 'h', 'sw', 'typeL'],
  text: ['l', 'h', 'p'],
};

// Story layout (layout: 'story', rendered by pages/story.mjs): the case told with the brand's own material.
export const STORY = {
  hero: ['l', 'alt'],
  statement: ['p'],
  photo: ['alt'],
  pair: ['alts'],
  line: ['l', 'p'],
  mark: ['l', 'l2', 'p', 'alts'],
  palette: ['alt', 'names'],
  rail: ['h', 'caps'],
  social: ['l', 'h', 'p'],
  web: ['l', 'h', 'p', 'title', 'hint'],
  close: ['p'],
  about: ['whoL', 'who', 'defL', 'quote'],
  steps: ['h', 'items'],
  type: ['items'],
  grid: ['h', 'caps'],
};

// Asset paths: a bare file name lives in the case's own folder, work/<slug>/<slug>-assets/; anything with a "/" is
// relative to the repo root (e.g. a client logo in project/assets/clients/).
export const asset = (k, f) => f.includes('/') ? f : `work/${k.slug}/${k.slug}-assets/${f}`;

const fail = (k, msg) => { throw new Error(`Case "${k.slug || k.file}" (.site/cases/${k.file}): ${msg}`); };

// Every language has the same keys, arrays of the same length, no empty strings, no placeholders.
function sameShape(k, where, t) {
  const walk = (a, b, path) => {
    if (typeof a === 'string') {
      if (typeof b !== 'string') fail(k, `${path} is text in EN but not in the other language`);
      return;
    }
    if (Array.isArray(a)) {
      if (!Array.isArray(b) || a.length !== b.length) fail(k, `${path} has ${a.length} items in EN but ${Array.isArray(b) ? b.length : 'none'} in another language`);
      a.forEach((x, i) => walk(x, b[i], `${path}[${i}]`));
      return;
    }
    if (a && typeof a === 'object') {
      for (const key of Object.keys(a)) if (!(key in b)) fail(k, `${path}.${key} is missing in a language`);
      for (const key of Object.keys(b)) if (!(key in a)) fail(k, `${path}.${key} is in a translation but not in EN`);
      for (const key of Object.keys(a)) walk(a[key], b[key], `${path}.${key}`);
    }
  };
  for (const lang of LANGS) if (!t || !t[lang]) fail(k, `${where}: the ${lang.toUpperCase()} copy is missing`);
  for (const lang of LANGS.slice(1)) walk(t.en, t[lang], `${where} (${lang})`);
  const text = JSON.stringify(t);
  if (PLACEHOLDER.test(text)) fail(k, `${where} still has a placeholder (${text.match(PLACEHOLDER)[0]})`);
  // Named fields can't be empty; inside lists '' means "none" (a video without a label, an image without a chip).
  const empty = (v, key) => typeof v === 'string' ? (!v.trim() && key) : Array.isArray(v) ? v.map(x => Array.isArray(x) || (x && typeof x === 'object') ? empty(x) : null).find(Boolean)
    : v && typeof v === 'object' ? Object.entries(v).map(([kk, x]) => empty(x, kk)).find(Boolean) : null;
  const e = empty(t);
  if (e) fail(k, `${where}: "${e}" is empty — write it or remove it`);
}

const need = (k, cond, msg) => { if (!cond) fail(k, msg); };
const file = (k, f, what) => { need(k, typeof f === 'string' && f, `${what} is missing`); need(k, existsSync(new URL(asset(k, f), ROOT)), `${what} "${asset(k, f)}" doesn't exist`); };

export function validate(k) {
  need(k, /^[a-z0-9]+(-[a-z0-9]+)*$/.test(k.slug || ''), 'slug must be lower-case letters, digits and hyphens');
  need(k, typeof k.name === 'string' && k.name, 'name is missing');
  need(k, typeof k.sec === 'string' && ROUTES[k.sec] && !NOT_SECTOR.includes(k.sec) && !k.sec.startsWith('j:'), `sec "${k.sec}" is not a sector page key (see ROUTES in lib.mjs)`);
  need(k, Array.isArray(k.services) && k.services.length && k.services.every(s => SERVICES.includes(s)), `services must be some of ${SERVICES.join(', ')}`);
  sameShape(k, 'd (one-line description)', k.d);
  if (k.rec) sameShape(k, 'rec', k.rec);
  sameShape(k, 'facts.sector', k.facts?.sector);
  file(k, k.hero, 'hero');
  file(k, k.logo, 'logo');
  (k.card?.g || []).forEach((f, i) => file(k, f, `card.g[${i}]`));
  if (k.card?.img) file(k, k.card.img, 'card.img');
  sameShape(k, 'copy', k.copy);
  for (const key of ['title', 'desc', 'h1', 'meta']) need(k, k.copy.en[key], `copy.en.${key} is missing`);
  need(k, k.copy.en.meta.some(r => /^sector$/i.test(r[0])), 'copy.meta needs a "Sector" row (it links to the sector page)');
  need(k, Array.isArray(k.blocks) && k.blocks.length, 'blocks is empty');
  if (k.layout === 'story') { validateStory(k); return k; }
  need(k, k.blocks.filter(b => b.type === 'carousel').length <= 1, 'only one carousel per case');
  k.blocks.forEach((b, i) => {
    const where = `blocks[${i}] (${b.type})`;
    need(k, BLOCKS[b.type], `${where}: unknown block type — use one of ${Object.keys(BLOCKS).join(', ')}`);
    sameShape(k, where, b.t);
    for (const key of BLOCKS[b.type]) need(k, key in b.t.en, `${where}: t.en.${key} is missing`);
    for (const f of [b.img, ...(b.imgs || []), ...(b.items || []).flatMap(v => [v.file, v.poster])].filter(Boolean)) file(k, f, where);
    const n = { videos: [b.items, b.t.en.labels], steps: [b.imgs, b.t.en.items], grid: [b.imgs, b.t.en.items], system: [b.swatches, b.t.en.sw] }[b.type];
    if (n) need(k, Array.isArray(n[0]) && Array.isArray(n[1]) && n[0].length === n[1].length, `${where}: the number of files/swatches and of texts don't match`);
    if (['carousel', 'masonry'].includes(b.type)) need(k, b.imgs?.length, `${where}: imgs is empty`);
  });
  if (k.proof) { file(k, k.proof.img, 'proof.img'); sameShape(k, 'proof', k.proof.t); for (const key of ['caseL', 'caseH', 'caseP', 'caseBtn']) need(k, k.proof.t.en[key], `proof.t.en.${key} is missing`); }
  return k;
}

function validateStory(k) {
  need(k, k.blocks[0].type === 'hero', 'a story case starts with a hero block');
  need(k, k.blocks.some(b => b.type === 'statement'), 'a story case needs a statement block (it carries the meta rows)');
  k.blocks.forEach((b, i) => {
    const where = `blocks[${i}] (${b.type})`;
    need(k, STORY[b.type], `${where}: unknown story block — use one of ${Object.keys(STORY).join(', ')}`);
    sameShape(k, where, b.t);
    for (const key of STORY[b.type]) need(k, key in b.t.en, `${where}: t.en.${key} is missing`);
    const files = [b.img, b.off, b.wide, b.video, b.poster, b.logo, b.src, b.sounds?.on, b.sounds?.off, b.intro?.mark, b.film?.mark, ...(b.fonts || []).map(f => f[1]), ...(b.imgs || []),
      ...(b.items || []).flatMap(v => [v.img, v.video, v.poster]), ...(b.tiles || []).map(t => t[2])].filter(Boolean);
    files.forEach(f => file(k, f, where));
    const n = { pair: [b.imgs, b.t.en.alts], mark: [b.tiles, b.t.en.alts], palette: [b.colors, b.t.en.names], rail: [b.items, b.t.en.caps], grid: [b.items, b.t.en.caps], type: [b.specs, b.t.en.items] }[b.type];
    if (n) need(k, Array.isArray(n[0]) && n[0].length === n[1].length, `${where}: the number of files/colours and of texts don't match`);
    if (b.type === 'hero' && b.intro) need(k, b.t.en.play, `${where}: a hero with an intro needs t.play (the replay button)`);
    if (b.film) need(k, b.intro && b.t.en.film, `${where}: film needs intro and t.film`);
  });
}

const load = async names => Promise.all(names.map(async f => ({ file: f, ...(await import(new URL(f, DIR))).default })));
const names = existsSync(DIR) ? readdirSync(DIR).filter(f => f.endsWith('.mjs') && !f.startsWith('_')).sort() : [];
export const LIST = await load(names);

// Registers a case with the site (route, projects, chain, JSON-LD, sector proof).
export function register(k) {
  validate(k);
  need(k, !ROUTES[k.slug] || CASES_BY[k.slug], `slug "${k.slug}" is already used by another page`);
  CASES_BY[k.slug] = k;
  ROUTES[k.slug] = `work/${k.slug}/`;
  const entry = { n: k.name, page: k.slug, sec: k.sec, t: k.services, d: k.d, ...(k.rec ? { rec: k.rec } : {}),
    img: asset(k, k.card?.img || k.hero), g: (k.card?.g || []).map(f => asset(k, f)) };
  entry.all = [entry.img, ...entry.g];
  // A work-in-progress project with the same name becomes this case, in its place; otherwise it goes after the last case.
  // home: [after, beside] places it in the home carousel and the Work index right after one project, with another beside it.
  const i = P.findIndex(p => p.n === k.name);
  if (k.home) { // home: ['Relats', 'Induktor'] → right after Relats, with Induktor pulled next to it
    if (i > -1) P.splice(i, 1);
    const [after, beside] = k.home, at = P.findIndex(p => p.n === after);
    need(k, at > -1, `home: "${after}" is not a project`);
    P.splice(at + 1, 0, entry);
    const j = beside ? P.findIndex(p => p.n === beside) : -1;
    if (beside) need(k, j > -1, `home: "${beside}" is not a project`);
    if (j > -1 && j !== at + 2) P.splice(at + 2 - (j < at + 1 ? 1 : 0), 0, P.splice(j, 1)[0]);
  }
  else if (i > -1) P[i] = entry;
  else P.splice(P.findLastIndex(p => p.page) + 1, 0, entry);
  const at = k.after ? CHAIN.indexOf(k.after) : -1;
  if (k.after) need(k, at > -1, `after "${k.after}" is not a case`);
  CHAIN.splice(at > -1 ? at + 1 : CHAIN.length, 0, k.slug);
  k.og = existsSync(new URL(`assets/site/og/${k.slug}.jpg`, ROOT)) ? `/assets/site/og/${k.slug}.jpg` : A(asset(k, k.hero)); // og.mjs makes the card after the first build
  CASES[k.slug] = { client: k.name, img: k.og, sector: k.facts.sector, services: k.services,
    ...(k.facts.partner ? { partner: k.facts.partner } : {}), ...(k.facts.time ? { time: k.facts.time } : {}), ...(k.facts.award ? { award: k.facts.award } : {}) };
  if (k.proof && !PROOF[k.sec]) PROOF[k.sec] = { img: asset(k, k.proof.img), case: k.slug, name: k.name, C: k.proof.t };
}
const CASES_BY = {};
LIST.forEach(register);
export const BY = CASES_BY;

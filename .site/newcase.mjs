// Starts a template case: node .site/newcase.mjs <slug> "<Client name>" <sector key>
// Writes .site/cases/<slug>.mjs with the sections of the identity method (step 6) and creates
// work/<slug>/<slug>-assets/. Every text is "TODO" and every file is a name to provide, so the build refuses
// to publish the case until each one is filled in. Block reference: .site/cases/_example.mjs.
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { ROUTES } from './lib.mjs';

const [slug, name, sec] = process.argv.slice(2);
if (!slug || !name || !sec) { console.log('Usage: node .site/newcase.mjs <slug> "<Client name>" <sector key>   (sector keys: see ROUTES in .site/lib.mjs, e.g. food, automotive, tech)'); process.exit(1); }
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) { console.log('The slug must be lower-case letters, digits and hyphens.'); process.exit(1); }
if (!ROUTES[sec]) { console.log(`"${sec}" is not a page key in ROUTES (.site/lib.mjs).`); process.exit(1); }
const file = new URL(`./cases/${slug}.mjs`, import.meta.url);
if (existsSync(file)) { console.log(`.site/cases/${slug}.mjs already exists.`); process.exit(1); }

const n = JSON.stringify(name);
const tri = o => `{\n      en: ${o.en},\n      ca: ${o.ca},\n      es: ${o.es} }`;
writeFileSync(file, `// ${name} — template case (see .site/cases/_example.mjs for every option).
// Images and videos: work/${slug}/${slug}-assets/. Copy: EN first (INFINIT© voice: short sentences with a full stop,
// "we", no exclamation marks), then CA and ES. No figure the client hasn't confirmed.
export default {
  slug: '${slug}',
  name: ${n},
  sec: '${sec}',
  services: ['strategy', 'brand', 'digital'],
  d: { en: 'TODO', ca: 'TODO', es: 'TODO' },
  hero: 'hero.webp',
  logo: 'logo-white.svg',
  facts: { sector: { en: 'TODO', ca: 'TODO', es: 'TODO' } },
  copy: {
    en: { title: '${name} — Brand identity case study | INFINIT©', desc: 'TODO', h1: 'TODO <b>TODO.</b>',
      meta: [['Client', ${n}], ['My role', 'TODO'], ['Sector', 'TODO'], ['Scope', 'TODO']] },
    ca: { title: '${name} — Cas d’identitat de marca | INFINIT©', desc: 'TODO', h1: 'TODO <b>TODO.</b>',
      meta: [['Client', ${n}], ['El meu rol', 'TODO'], ['Sector', 'TODO'], ['Abast', 'TODO']] },
    es: { title: '${name} — Caso de identidad de marca | INFINIT©', desc: 'TODO', h1: 'TODO <b>TODO.</b>',
      meta: [['Cliente', ${n}], ['Mi rol', 'TODO'], ['Sector', 'TODO'], ['Alcance', 'TODO']] },
  },
  blocks: [
    { type: 'about', t: ${tri({
      en: `{ whoL: 'Who is ${name}', who: 'TODO', defL: 'The vision', quote: '“TODO <b>TODO.”</b>' }`,
      ca: `{ whoL: 'Qui és ${name}', who: 'TODO', defL: 'La visió', quote: '“TODO <b>TODO.”</b>' }`,
      es: `{ whoL: 'Quién es ${name}', who: 'TODO', defL: 'La visión', quote: '“TODO <b>TODO.”</b>' }` })} },
    { type: 'pillars', t: ${tri({
      en: `{ l: 'The work', h: 'TODO', items: [['01 · Positioning', 'Strategy', 'TODO'], ['02 · Brand & art direction', 'Identity', 'TODO'], ['03 · Digital', 'Experience', 'TODO']] }`,
      ca: `{ l: 'La feina', h: 'TODO', items: [['01 · Posicionament', 'Estratègia', 'TODO'], ['02 · Marca i direcció d’art', 'Identitat', 'TODO'], ['03 · Digital', 'Experiència', 'TODO']] }`,
      es: `{ l: 'El trabajo', h: 'TODO', items: [['01 · Posicionamiento', 'Estrategia', 'TODO'], ['02 · Marca y dirección de arte', 'Identidad', 'TODO'], ['03 · Digital', 'Experiencia', 'TODO']] }` })} },
    { type: 'videos', items: [{ file: 'logo-motion.mp4', poster: 'logo-motion-poster.jpg', wide: true }], t: ${tri({
      en: `{ labels: ['The mark, in motion'] }`, ca: `{ labels: ['El símbol, en moviment'] }`, es: `{ labels: ['El símbolo, en movimiento'] }` })} },
    { type: 'carousel', imgs: ['art-01.webp', 'art-02.webp', 'art-03.webp', 'art-04.webp', 'art-05.webp'], t: ${tri({
      en: `{ l: 'Art direction', h: 'TODO', alt: '${name} art direction' }`, ca: `{ l: 'Direcció d’art', h: 'TODO', alt: 'Direcció d’art de ${name}' }`, es: `{ l: 'Dirección de arte', h: 'TODO', alt: 'Dirección de arte de ${name}' }` })} },
    { type: 'grid', imgs: ['app-01.webp', 'app-02.webp', 'app-03.webp', 'app-04.webp'], t: ${tri({
      en: `{ l: 'Applications', h: 'TODO', items: [['TODO', 'TODO'], ['TODO', 'TODO'], ['TODO', 'TODO'], ['TODO', 'TODO']] }`,
      ca: `{ l: 'Aplicacions', h: 'TODO', items: [['TODO', 'TODO'], ['TODO', 'TODO'], ['TODO', 'TODO'], ['TODO', 'TODO']] }`,
      es: `{ l: 'Aplicaciones', h: 'TODO', items: [['TODO', 'TODO'], ['TODO', 'TODO'], ['TODO', 'TODO'], ['TODO', 'TODO']] }` })} },
    { type: 'system', swatches: [['#000000', '#fff'], ['#FFFFFF', '', true]], fonts: [{ name: 'TODO' }], t: ${tri({
      en: `{ l: 'The system · Colour & type', h: 'TODO', sw: ['TODO', 'TODO'], typeL: 'The typeface', fonts: ['TODO'] }`,
      ca: `{ l: 'El sistema · Color i tipografia', h: 'TODO', sw: ['TODO', 'TODO'], typeL: 'La tipografia', fonts: ['TODO'] }`,
      es: `{ l: 'El sistema · Color y tipografía', h: 'TODO', sw: ['TODO', 'TODO'], typeL: 'La tipografía', fonts: ['TODO'] }` })} },
  ],
};
`);
mkdirSync(new URL(`../work/${slug}/${slug}-assets/`, import.meta.url), { recursive: true });
console.log(`Created .site/cases/${slug}.mjs and work/${slug}/${slug}-assets/. Fill in every TODO, add the files, then: node .site/build.mjs && node .site/qa.mjs`);

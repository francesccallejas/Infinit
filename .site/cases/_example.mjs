// Reference for template case files. Files starting with "_" are not published.
// A real case: .site/cases/<slug>.mjs (start one with `node .site/newcase.mjs <slug>`), images and videos in
// work/<slug>/<slug>-assets/ (WebP for images, MP4 + JPG poster for videos). Then `node .site/build.mjs`.
// `node .site/qa.mjs --example` renders this file to a scratch folder so the blocks can be checked.
//
// Rules the build enforces:
// - copy in EN, CA and ES with the same keys and the same number of items (EN first, the others translated);
// - no placeholders ([XX], TODO, TBD) and no empty texts: an unconfirmed figure stays out of the case;
// - every file named here exists;
// - the meta rows include "Sector" (it links to the sector page `sec`).
// Paths: a bare file name ("hero.webp") is in work/<slug>/<slug>-assets/; a path with "/" is from the repo root.
// Text fields accept <b>…</b> only where noted (h1, quote, steps titles, text.h): the rest is escaped.
export default {
  slug: 'example',              // URL: /<lang>/work/example/
  name: 'Example',              // the client's name, as written
  sec: 'food',                  // sector page key (ROUTES in lib.mjs): the meta "Sector" row and the sector page link here
  services: ['strategy', 'brand', 'digital'], // from S in data.mjs: strategy · brand · digital · product · content
  after: 'induktor',            // optional: its place in the next-case chain (default: after the last case)
  // If a "Work in progress" project in data.mjs has the same name, this case replaces it in place.
  d: { en: 'a one-line description', ca: 'una descripció d’una línia', es: 'una descripción de una línea' }, // cards, Work list, llms.txt
  // rec: { en: 'Record · 10 days', ca: 'Rècord · 10 dies', es: 'Récord · 10 días' }, // optional chip, only if true and confirmed
  hero: 'work/bunnker/bunnker-assets/hero.webp',          // the dark hero background
  logo: 'work/bunnker/bunnker-assets/bunnker-logo-white.png', // shown white over the hero
  logoInvert: false,            // true turns a dark logo white
  card: { img: 'project/assets/images/Bunnker Final.webp', g: ['work/bunnker/bunnker-assets/int-03.webp'] }, // optional: home / Work images (default: the hero)
  facts: {                      // case-study JSON-LD (must match the visible copy)
    sector: { en: 'Food · Restaurants', ca: 'Alimentació · Restauració', es: 'Alimentación · Restauración' },
    // partner: 'Studio name', time: 'P10D', award: { en: …, ca: …, es: … },
  },
  // Optional: shown on the sector page when that page has no case yet.
  proof: { img: 'work/bunnker/bunnker-assets/int-12.webp', t: {
    en: { caseL: 'Case · Example', caseH: 'A short line about the case.', caseP: 'Two sentences on what we did and why it matters for this sector.', caseBtn: 'See the Example case' },
    ca: { caseL: 'Cas · Example', caseH: 'Una frase curta sobre el cas.', caseP: 'Dues frases sobre què vam fer i per què importa en aquest sector.', caseBtn: 'Mira el cas Example' },
    es: { caseL: 'Caso · Example', caseH: 'Una frase corta sobre el caso.', caseP: 'Dos frases sobre qué hicimos y por qué importa en este sector.', caseBtn: 'Mira el caso Example' } } },
  copy: {
    en: { title: 'Example — Brand identity case study | INFINIT©', desc: 'How INFINIT© built the Example brand: strategy, identity and website.', h1: 'A short claim with <b>a point.</b>',
      chips: [], // optional extra chips after the services (e.g. an award)
      meta: [['Client', 'Example'], ['My role', 'Brand & Strategy Director'], ['Sector', 'Food · Restaurants'], ['Scope', 'Strategy · Identity · Digital']] },
    ca: { title: 'Example — Cas d’identitat de marca | INFINIT©', desc: 'Com INFINIT© va construir la marca Example: estratègia, identitat i web.', h1: 'Un claim curt amb <b>punt.</b>',
      chips: [],
      meta: [['Client', 'Example'], ['El meu rol', 'Director de marca i estratègia'], ['Sector', 'Alimentació · Restauració'], ['Abast', 'Estratègia · Identitat · Digital']] },
    es: { title: 'Example — Caso de identidad de marca | INFINIT©', desc: 'Cómo INFINIT© construyó la marca Example: estrategia, identidad y web.', h1: 'Un claim corto con <b>punto.</b>',
      chips: [],
      meta: [['Cliente', 'Example'], ['Mi rol', 'Director de marca y estrategia'], ['Sector', 'Alimentación · Restauración'], ['Alcance', 'Estrategia · Identidad · Digital']] },
  },
  // The page, in order. Block types: about · pillars · videos · steps · full · carousel · masonry · grid · image · system · text.
  blocks: [
    { type: 'about', t: {
      en: { whoL: 'Who is Example', who: 'One paragraph on what the client does and for whom.', defL: 'The vision', quote: '“The client’s ambition in one sentence — <b>with the key words in bold.”</b>' },
      ca: { whoL: 'Qui és Example', who: 'Un paràgraf sobre què fa el client i per a qui.', defL: 'La visió', quote: '“L’ambició del client en una frase — <b>amb les paraules clau en negreta.”</b>' },
      es: { whoL: 'Quién es Example', who: 'Un párrafo sobre qué hace el cliente y para quién.', defL: 'La visión', quote: '“La ambición del cliente en una frase — <b>con las palabras clave en negrita.”</b>' } } },
    { type: 'pillars', t: {
      en: { l: 'The work', h: 'Strategy, identity, digital.', items: [['01 · Positioning', 'Strategy', 'Two or three sentences.'], ['02 · Brand & art direction', 'Identity', 'Two or three sentences.'], ['03 · Digital', 'Experience', 'Two or three sentences.']] },
      ca: { l: 'La feina', h: 'Estratègia, identitat, digital.', items: [['01 · Posicionament', 'Estratègia', 'Dues o tres frases.'], ['02 · Marca i direcció d’art', 'Identitat', 'Dues o tres frases.'], ['03 · Digital', 'Experiència', 'Dues o tres frases.']] },
      es: { l: 'El trabajo', h: 'Estrategia, identidad, digital.', items: [['01 · Posicionamiento', 'Estrategia', 'Dos o tres frases.'], ['02 · Marca y dirección de arte', 'Identidad', 'Dos o tres frases.'], ['03 · Digital', 'Experiencia', 'Dos o tres frases.']] } } },
    // One label per video ('' for none). wide: full row. sound: the file has audio (adds the sound toggle).
    { type: 'videos', items: [{ file: 'work/bunnker/bunnker-assets/logo-motion.mp4', poster: 'work/bunnker/bunnker-assets/logo-motion-poster.jpg' }, { file: 'work/bunnker/bunnker-assets/web.mp4', poster: 'work/bunnker/bunnker-assets/web-poster.jpg' }], t: {
      en: { labels: ['The mark, in motion', 'The website, in motion'] }, ca: { labels: ['El símbol, en moviment', 'La web, en moviment'] }, es: { labels: ['El símbolo, en movimiento', 'La web, en movimiento'] } } },
    // Text and image side by side, alternating. items: [label, title (<b> allowed), text, chip ('' for none), image alt].
    { type: 'steps', imgs: ['work/relats/relats-assets/join-the-ride.webp', 'work/relats/relats-assets/brand-context-2.webp'], t: {
      en: { h: 'How we did it', items: [['01 · The challenge', 'A short title.', 'Two sentences.', 'Positioning', 'Describe the image'], ['02 · The idea', 'Another <b>title.</b>', 'Two sentences.', '', 'Describe the image']] },
      ca: { h: 'Com ho vam fer', items: [['01 · El repte', 'Un títol curt.', 'Dues frases.', 'Posicionament', 'Descriu la imatge'], ['02 · La idea', 'Un altre <b>títol.</b>', 'Dues frases.', '', 'Descriu la imatge']] },
      es: { h: 'Cómo lo hicimos', items: [['01 · El reto', 'Un título corto.', 'Dos frases.', 'Posicionamiento', 'Describe la imagen'], ['02 · La idea', 'Otro <b>título.</b>', 'Dos frases.', '', 'Describe la imagen']] } } },
    { type: 'carousel', imgs: ['work/bunnker/bunnker-assets/art-01.webp', 'work/bunnker/bunnker-assets/art-02.webp', 'work/bunnker/bunnker-assets/art-03.webp', 'work/bunnker/bunnker-assets/art-04.webp', 'work/bunnker/bunnker-assets/art-05.webp'], t: {
      en: { l: 'Art direction', h: 'The feeling, first.', alt: 'Example art direction' }, ca: { l: 'Direcció d’art', h: 'Primer, la sensació.', alt: 'Direcció d’art d’Example' }, es: { l: 'Dirección de arte', h: 'Primero, la sensación.', alt: 'Dirección de arte de Example' } } },
    { type: 'full', img: 'work/relats/relats-assets/turbine-2400.webp', t: {
      en: { l: 'Made visible', h: 'One line over a full-bleed photo.', p: 'Two sentences.' }, ca: { l: 'Fet visible', h: 'Una frase sobre una foto a sang.', p: 'Dues frases.' }, es: { l: 'Hecho visible', h: 'Una frase sobre una foto a sangre.', p: 'Dos frases.' } } },
    // Applications: one chip ('' for none) and one alt per image.
    { type: 'grid', imgs: ['work/relats/relats-assets/social-1.webp', 'work/relats/relats-assets/mobile-app.webp', 'work/relats/relats-assets/offices.webp', 'work/relats/relats-assets/social-2.webp'], t: {
      en: { l: 'In the field', h: 'The system at work.', items: [['Social', 'Social post'], ['App', 'Mobile app'], ['Offices', 'Office signage'], ['', 'Social post']] },
      ca: { l: 'Sobre el terreny', h: 'El sistema treballant.', items: [['Xarxes', 'Publicació a xarxes'], ['App', 'App mòbil'], ['Oficines', 'Senyalística de l’oficina'], ['', 'Publicació a xarxes']] },
      es: { l: 'Sobre el terreno', h: 'El sistema trabajando.', items: [['Redes', 'Publicación en redes'], ['App', 'App móvil'], ['Oficinas', 'Señalética de la oficina'], ['', 'Publicación en redes']] } } },
    { type: 'masonry', imgs: ['work/bunnker/bunnker-assets/int-01.webp', 'work/bunnker/bunnker-assets/int-02.webp', 'work/bunnker/bunnker-assets/int-03.webp', 'work/bunnker/bunnker-assets/int-04.webp', 'work/bunnker/bunnker-assets/int-05.webp'], t: {
      en: { l: 'Details', h: 'Up close.', alt: 'Example detail' }, ca: { l: 'Detalls', h: 'De prop.', alt: 'Detall d’Example' }, es: { l: 'Detalles', h: 'De cerca.', alt: 'Detalle de Example' } } },
    // Optional link + btn: a button to the live site.
    { type: 'image', img: 'work/relats/relats-assets/staying-ahead.webp', link: 'https://example.com', t: {
      en: { l: 'The website', h: 'A website built to scale.', alt: 'Example website', btn: 'Visit the site' }, ca: { l: 'La web', h: 'Una web feta per créixer.', alt: 'Web d’Example', btn: 'Visita la web' }, es: { l: 'La web', h: 'Una web hecha para crecer.', alt: 'Web de Example', btn: 'Visita la web' } } },
    // swatches: [hex, text colour (optional), outline for light colours (optional)]; one name per swatch.
    // fonts: name + optional CSS for the sample; t.fonts: one role per font.
    { type: 'system', swatches: [['#FE585A', '#fff'], ['#524741', '#fff'], ['#E8E5E0'], ['#FFFFFF', '', true]], fonts: [{ name: 'Suisse Int’l' }, { name: 'Suisse Int’l', css: 'font-weight:700' }], t: {
      en: { l: 'The system · Colour & type', h: 'The palette, named.', sw: ['Coral', 'Earth', 'Cream', 'White'], typeL: 'The typeface', fonts: ['Regular', 'SemiBold'] },
      ca: { l: 'El sistema · Color i tipografia', h: 'La paleta, amb nom.', sw: ['Corall', 'Terra', 'Crema', 'Blanc'], typeL: 'La tipografia', fonts: ['Regular', 'SemiBold'] },
      es: { l: 'El sistema · Color y tipografía', h: 'La paleta, con nombre.', sw: ['Coral', 'Tierra', 'Crema', 'Blanco'], typeL: 'La tipografía', fonts: ['Regular', 'SemiBold'] } } },
    { type: 'text', t: {
      en: { l: 'Finally', h: 'A closing statement.', p: 'Two sentences.' }, ca: { l: 'Finalment', h: 'Una frase de tancament.', p: 'Dues frases.' }, es: { l: 'Por último', h: 'Una frase de cierre.', p: 'Dos frases.' } } },
  ],
};

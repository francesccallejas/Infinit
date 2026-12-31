// ORMA (ORMA Parts): rebrand and online store for an engineering parts maker for camper and adventure vans.
// Story layout (.site/pages/story.mjs). Source: the Orma Parts project, marca/llancament/cas-orma/ (maqueta
// https://claude.ai/artifact/3xDhmmdEo99q4NiPHQ6kez). Cesc's rules for this case: the logo animation is the intro
// ORMA's site already has (the O is never redrawn); the store photos, whole; on the phone only a still of the store's
// front page; the only red is #FF4639 and there is no pink; the suspension carries no price.
const O = 'o-mark-black.svg';
const intro = { mark: O, bg: '#FAFAF9', ink: '#0B0C0D', accent: '#FF4639' };
export default {
  slug: 'orma',
  name: 'ORMA',
  sec: 'automotive',
  services: ['strategy', 'brand', 'digital'],
  layout: 'story',
  home: ['Induktor'],           // home carousel: right after Induktor (proposal, Cesc to confirm)
  d: { en: 'engineered van parts', ca: 'peces d’enginyeria per a furgonetes', es: 'piezas de ingeniería para furgonetas' },
  hero: 's-hero.webp',
  logo: 'orma-parts-white.svg',
  card: { img: 's-hero.webp', g: ['s-plinth.webp', 's-van.webp'] },
  facts: { sector: { en: 'Automotive · Camper and adventure vans', ca: 'Automoció · Furgonetes camper i d’aventura', es: 'Automoción · Furgonetas camper y de aventura' } },
  copy: {
    en: { title: 'ORMA — Rebrand and online store for engineered van parts | INFINIT©', desc: 'How INFINIT© rebranded ORMA, a maker of engineered parts for camper and adventure vans: strategy, identity and an online store in three languages.',
      h1: 'A van shouldn’t just look ready.',
      meta: [['Client', 'ORMA · CAMPER4ALL, S.L.'], ['Sector', 'Automotive · Camper and adventure vans'], ['Scope', 'Strategy · Identity · Digital']] },
    ca: { title: 'ORMA — Rebranding i botiga en línia de peces per a furgonetes | INFINIT©', desc: 'Com INFINIT© va refer la marca d’ORMA, que fa peces d’enginyeria per a furgonetes camper i d’aventura: estratègia, identitat i una botiga en línia en tres idiomes.',
      h1: 'Una furgoneta no només ha de semblar preparada.',
      meta: [['Client', 'ORMA · CAMPER4ALL, S.L.'], ['Sector', 'Automoció · Furgonetes camper i d’aventura'], ['Abast', 'Estratègia · Identitat · Digital']] },
    es: { title: 'ORMA — Rebranding y tienda online de piezas para furgonetas | INFINIT©', desc: 'Cómo INFINIT© rehízo la marca de ORMA, que fabrica piezas de ingeniería para furgonetas camper y de aventura: estrategia, identidad y una tienda online en tres idiomas.',
      h1: 'Una furgoneta no solo tiene que parecer preparada.',
      meta: [['Cliente', 'ORMA · CAMPER4ALL, S.L.'], ['Sector', 'Automoción · Furgonetas camper y de aventura'], ['Alcance', 'Estrategia · Identidad · Digital']] },
  },
  blocks: [
    { type: 'hero', img: 's-hero.webp', intro, t: {
      en: { l: 'ORMA · Rebrand and online store', alt: 'A black Sprinter 4x4 from behind in a concrete garage, with the spare wheel, the ladder and the red tail lights on', play: 'Watch the intro, with sound' },
      ca: { l: 'ORMA · Rebranding i botiga en línia', alt: 'Sprinter 4x4 negra d’esquena en un garatge de formigó, amb la roda de recanvi, l’escala i els pilots vermells encesos', play: 'Mira la intro, amb so' },
      es: { l: 'ORMA · Rebranding y tienda online', alt: 'Sprinter 4x4 negra de espaldas en un garaje de hormigón, con la rueda de repuesto, la escalera y los pilotos rojos encendidos', play: 'Mira la intro, con sonido' } } },
    { type: 'statement', t: {
      en: { p: 'ORMA makes engineered parts for camper and adventure vans. <b>The brand had to read as an engineering company, not as one more accessories shop.</b>' },
      ca: { p: 'ORMA fa peces d’enginyeria per a furgonetes camper i d’aventura. <b>La marca s’havia de llegir com una empresa d’enginyeria, no com una botiga d’accessoris més.</b>' },
      es: { p: 'ORMA fabrica piezas de ingeniería para furgonetas camper y de aventura. <b>La marca tenía que leerse como una empresa de ingeniería, no como una tienda de accesorios más.</b>' } } },
    { type: 'about', t: {
      en: { whoL: 'Who ORMA is', who: 'A European specialist in components and integrated systems for the Mercedes Sprinter W907, VW Crafter, MAN TGE and Fiat Ducato. Every part is fitted on a real van at the workshop in Celrà, Girona, before it goes on sale.', defL: 'The definition', quote: 'A van shouldn’t just look ready. It has to be ready.' },
      ca: { whoL: 'Qui és ORMA', who: 'Un especialista europeu en components i sistemes integrats per a Mercedes Sprinter W907, VW Crafter, MAN TGE i Fiat Ducato. Cada peça es munta en una furgoneta real al taller de Celrà, a Girona, abans de posar-se a la venda.', defL: 'La definició', quote: 'Una furgoneta no només ha de semblar preparada. Ha d’estar preparada.' },
      es: { whoL: 'Quién es ORMA', who: 'Un especialista europeo en componentes y sistemas integrados para Mercedes Sprinter W907, VW Crafter, MAN TGE y Fiat Ducato. Cada pieza se monta en una furgoneta real en el taller de Celrà, en Girona, antes de ponerse a la venta.', defL: 'La definición', quote: 'Una furgoneta no solo tiene que parecer preparada. Tiene que estar preparada.' } } },
    { type: 'photo', img: 's-studio.webp', wide: 's-plinth.webp', t: {
      en: { alt: 'The matt black Expedition Wheel on a plinth in a dark studio, with the O on the centre cap', cap: 'The Expedition Wheel. The O, on every cap.' },
      ca: { alt: 'Expedition Wheel negra mat sobre un pedestal en un estudi fosc, amb la O a la tapa central', cap: 'L’Expedition Wheel. La O, a cada tapa.' },
      es: { alt: 'Expedition Wheel negra mate sobre un pedestal en un estudio oscuro, con la O en la tapa central', cap: 'La Expedition Wheel. La O, en cada tapa.' } } },
    { type: 'mark', logo: 'orma-parts-white.svg', tiles: [['#FAFAF9', '#0B0C0D', 'orma-primary-black.svg'], ['#2A2A2A', '#FAFAF9', O, true], ['#E8E4DD', '#0B0C0D', 'orma-stencil-ink.svg']], intro, film: { mark: O, after: '#FAFAF9' }, t: {
      en: { l: 'The logo', l2: 'A single cut', p: 'A square-shouldered logotype with a single cut in the O, one eleventh of its height. It works on a wheel cap, on an invoice and at 16 pixels.', alts: ['The ORMA logotype in black on paper', 'The O in white on graphite', 'The stencil version, with the cut repeated in the R'],
        film: { l: 'The logo, in motion', h: 'Two beats, and it opens.', p: 'The second beat is the only red. Then the O swallows the screen and the store is behind it. It plays once per visit, and never for anyone who asked their phone for less motion.', replay: 'Tap to replay' } },
      ca: { l: 'El logo', l2: 'Un sol tall', p: 'Un logotip d’espatlles rectes amb un sol tall a la O, d’una onzena part de l’alçada. Funciona en una tapa de roda, en una factura i a 16 píxels.', alts: ['Logotip ORMA en negre sobre paper', 'La O en blanc sobre grafit', 'La versió estergit, amb el tall repetit a la R'],
        film: { l: 'El logo, en moviment', h: 'Dos batecs, i s’obre.', p: 'El segon batec és l’únic vermell. Després la O s’empassa la pantalla i al darrere hi ha la botiga. Surt una vegada per visita, i mai a qui ha demanat menys moviment al seu mòbil.', replay: 'Toca per repetir' } },
      es: { l: 'El logo', l2: 'Un solo corte', p: 'Un logotipo de hombros rectos con un solo corte en la O, de una onceava parte de su altura. Funciona en una tapa de rueda, en una factura y a 16 píxeles.', alts: ['Logotipo ORMA en negro sobre papel', 'La O en blanco sobre grafito', 'La versión estarcido, con el corte repetido en la R'],
        film: { l: 'El logo, en movimiento', h: 'Dos latidos, y se abre.', p: 'El segundo latido es el único rojo. Después la O se traga la pantalla y detrás está la tienda. Sale una vez por visita, y nunca a quien ha pedido menos movimiento en su móvil.', replay: 'Toca para repetir' } } } },
    { type: 'steps', t: {
      en: { h: 'How we did it', items: [
        ['01 · The challenge', 'Capability, not costume.', 'The accessories market sells the look of capability: black paint, big wheels, campfire photos. ORMA’s parts are designed, validated and fitted. The image had to prove it before anyone read a spec sheet.'],
        ['02 · The idea', 'One cut, where the part leaves the sheet.', 'The O is open at the top, the way steel is cut. The same cut works on screen, on a wheel cap and in laser-cut metal. When the logo itself is cut, the R carries it too, so nothing is left loose.'],
        ['03 · The system', 'Right angles. One red. Numbers in mono.', 'Six warm neutrals and one red, never more than a tenth of the surface. A store in three languages where you choose your van first, and everything after it fits.']] },
      ca: { h: 'Com ho hem fet', items: [
        ['01 · El repte', 'Capacitat, no disfressa.', 'El mercat d’accessoris ven l’aparença de capacitat: pintura negra, rodes grans, fotos amb foguera. Les peces d’ORMA estan dissenyades, validades i instal·lades. La imatge ho havia de demostrar abans que ningú llegís una fitxa.'],
        ['02 · La idea', 'Un tall, allà on la peça surt de la planxa.', 'La O és oberta a dalt, com es talla l’acer. El mateix tall funciona en pantalla, en una tapa de roda i en metall tallat amb làser. Quan es talla el logo mateix, la R també el porta, perquè res no quedi solt.'],
        ['03 · El sistema', 'Angles rectes. Un vermell. Números en mono.', 'Sis neutres càlids i un vermell, mai més d’una desena part de la superfície. Una botiga en tres idiomes on primer tries la furgoneta, i tot el que ve després hi encaixa.']] },
      es: { h: 'Cómo lo hicimos', items: [
        ['01 · El reto', 'Capacidad, no disfraz.', 'El mercado de accesorios vende la apariencia de capacidad: pintura negra, ruedas grandes, fotos con hoguera. Las piezas de ORMA están diseñadas, validadas e instaladas. La imagen tenía que demostrarlo antes de que nadie leyera una ficha.'],
        ['02 · La idea', 'Un corte, donde la pieza sale de la plancha.', 'La O está abierta arriba, como se corta el acero. El mismo corte funciona en pantalla, en una tapa de rueda y en metal cortado con láser. Cuando se corta el propio logo, la R también lo lleva, para que nada quede suelto.'],
        ['03 · El sistema', 'Ángulos rectos. Un rojo. Números en mono.', 'Seis neutros cálidos y un rojo, nunca más de una décima parte de la superficie. Una tienda en tres idiomas donde primero eliges la furgoneta, y todo lo que viene después encaja.']] } } },
    { type: 'palette', mono: "'ORMA Plex Mono',ui-monospace,monospace", colors: [['#FAFAF9', '#0B0C0D', 34], ['#0B0C0D', '#FAFAF9', 28], ['#F1EFEB', '#0B0C0D', 14], ['#2A2A2A', '#FAFAF9', 9], ['#B5AFA5', '#0B0C0D', 5], ['#686766', '#FAFAF9', 4], ['#FF4639', '#0B0C0D', 6]], t: {
      en: { alt: 'The palette at its real proportion: paper, ink, bone, graphite, dust, stone and one red', names: [['Paper', 'Ground'], ['Ink', 'Type'], ['Bone 50', 'Panels'], ['Graphite', 'Product'], ['Dust', 'Lines'], ['Stone', 'Notes'], ['Red', 'One detail']] },
      ca: { alt: 'Paleta en proporció real: paper, negre, os, grafit, pols, pedra i un vermell', names: [['Paper', 'Fons'], ['Ink', 'Lletra'], ['Bone 50', 'Plafons'], ['Graphite', 'Producte'], ['Dust', 'Línies'], ['Stone', 'Notes'], ['Red', 'Un detall']] },
      es: { alt: 'Paleta en proporción real: papel, tinta, hueso, grafito, polvo, piedra y un rojo', names: [['Paper', 'Fondo'], ['Ink', 'Letra'], ['Bone 50', 'Paneles'], ['Graphite', 'Producto'], ['Dust', 'Líneas'], ['Stone', 'Notas'], ['Red', 'Un detalle']] } } },
    { type: 'type', fonts: [['ORMA Archivo', 'archivo.woff2', '500 800', '100% 125%'], ['ORMA General Sans', 'generalsans.woff2', '200 700'], ['ORMA Plex Mono', 'plexmono-400.woff2', '400']],
      specs: ["font-family:'ORMA Archivo';font-stretch:118%;font-weight:700;text-transform:uppercase;letter-spacing:-.01em;line-height:1", "font-family:'ORMA General Sans';font-weight:500;letter-spacing:-.02em", "font-family:'ORMA Plex Mono';letter-spacing:-.03em"], t: {
      en: { items: [['Archivo Expanded', 'Headlines · capitals, always at 118% width', 'It has to be ready.'], ['General Sans', 'Text and interface', 'Every part is fitted on a real van.'], ['IBM Plex Mono', 'Every number: price, reference, torque, date', '0123456789']] },
      ca: { items: [['Archivo Expanded', 'Titulars · majúscules, sempre al 118% d’amplada', 'Ha d’estar preparada.'], ['General Sans', 'Text i interfície', 'Cada peça es munta en una furgoneta real.'], ['IBM Plex Mono', 'Cada número: preu, referència, parell, data', '0123456789']] },
      es: { items: [['Archivo Expanded', 'Titulares · mayúsculas, siempre al 118% de anchura', 'Tiene que estar preparada.'], ['General Sans', 'Texto e interfaz', 'Cada pieza se monta en una furgoneta real.'], ['IBM Plex Mono', 'Cada número: precio, referencia, par, fecha', '0123456789']] } } },
    { type: 'pair', imgs: ['s-beadlock.webp', 's-frontal-placa.webp'], t: {
      en: { alts: ['The Expedition Wheel with beadlock ring, three-quarter view, in a dark studio', 'The front of a sand-coloured Sprinter, with the winch built into the bumper and the ORMA plate on it'] },
      ca: { alts: ['Expedition Wheel amb anell beadlock, de tres quarts, en un estudi fosc', 'Frontal d’una Sprinter de color sorra, amb el cabrestant integrat al para-xocs i la placa d’ORMA'] },
      es: { alts: ['Expedition Wheel con anillo beadlock, de tres cuartos, en un estudio oscuro', 'Frontal de una Sprinter de color arena, con el cabrestante integrado en el parachoques y la placa de ORMA'] } } },
    { type: 'line', t: {
      en: { l: 'Product', p: 'Matt black, one red detail where the hand goes, and the O where another logo would shout.' },
      ca: { l: 'Producte', p: 'Negre mat, un detall vermell allà on va la mà, i la O on un altre logo cridaria.' },
      es: { l: 'Producto', p: 'Negro mate, un detalle rojo donde va la mano, y la O donde otro logo gritaría.' } } },
    { type: 'rail', items: [{ img: 's-ladder.webp' }, { img: 's-rear.webp' }, { img: 's-34b.webp' }, { img: 's-cap.webp' }], t: {
      en: { h: 'Measured on the van it goes on.', caps: ['Cargo H2 ladder', 'Rear load', 'Expedition Wheel', 'The O, on the cap'] },
      ca: { h: 'Mesurat a la furgoneta on va.', caps: ['Escala Cargo H2', 'Càrrega posterior', 'Expedition Wheel', 'La O, a la tapa'] },
      es: { h: 'Medido en la furgoneta donde va.', caps: ['Escalera Cargo H2', 'Carga trasera', 'Expedition Wheel', 'La O, en la tapa'] } } },
    { type: 'photo', img: 's-van.webp', t: {
      en: { alt: 'A grey Sprinter side-on on a forest road, with the Expedition Wheel on the front', cap: 'Real vans, real places. Warm neutral colour, and no campfire.' },
      ca: { alt: 'Sprinter gris de costat en una pista de bosc, amb l’Expedition Wheel a la roda davantera', cap: 'Furgonetes reals, llocs reals. Color neutre i càlid, i cap foguera.' },
      es: { alt: 'Sprinter gris de lado en una pista de bosque, con la Expedition Wheel en la rueda delantera', cap: 'Furgonetas reales, lugares reales. Color neutro y cálido, y ninguna hoguera.' } } },
    { type: 'grid', ratio: '1817/2272', items: [{ img: 'mx-samarreta.webp' }, { img: 'mx-ampolla.webp' }, { img: 'mx-gorra.webp' }, { img: 'mx-clauer.webp' }], t: {
      en: { h: 'Take the brand home.', caps: ['The T-shirt', 'The bottle', 'The cap', 'The key ring'] },
      ca: { h: 'Per endur-se la marca.', caps: ['La samarreta', 'L’ampolla', 'La gorra', 'El clauer'] },
      es: { h: 'Para llevarse la marca.', caps: ['La camiseta', 'La botella', 'La gorra', 'El llavero'] } } },
    { type: 'rail', dark: true, items: [{ video: 'intro.mp4', poster: 'intro-poster.webp' }, { video: 'roda.mp4', poster: 'roda-poster.webp' }, { video: 'nit.mp4', poster: 'nit-poster.webp' }], t: {
      en: { h: 'In motion.', l: 'Micro videos', caps: ['The intro, on a loop', 'The wheel, shot by shot', 'The van, at night'] },
      ca: { h: 'En moviment.', l: 'Microvídeos', caps: ['La intro, en bucle', 'La roda, pla a pla', 'La furgoneta, de nit'] },
      es: { h: 'En movimiento.', l: 'Microvídeos', caps: ['La intro, en bucle', 'La rueda, plano a plano', 'La furgoneta, de noche'] } } },
    { type: 'social', imgs: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `ig-${i}.webp`), t: {
      en: { l: 'Instagram', h: 'A feed in grey, black and white.', p: 'The red waits for launch day. One thing per post, three posts per row.' },
      ca: { l: 'Instagram', h: 'Un feed en gris, negre i blanc.', p: 'El vermell espera el dia del llançament. Una cosa per post, tres posts per fila.' },
      es: { l: 'Instagram', h: 'Un feed en gris, negro y blanco.', p: 'El rojo espera al día del lanzamiento. Una cosa por post, tres posts por fila.' } } },
    { type: 'web', img: 's-botiga.webp', bg: '#0B0C0D', fg: '#FAFAF9', t: {
      en: { l: 'The store', h: 'Choose your van first. Everything after it fits.', p: 'The store’s front page, on a phone. Three languages, prices in mono and a garage that remembers your van.', title: 'The front page of the ORMA store on a phone', hint: 'The store' },
      ca: { l: 'La botiga', h: 'Primer tries la furgoneta. Tot el que ve després hi encaixa.', p: 'La portada de la botiga, al mòbil. Tres idiomes, el preu en mono i un garatge que recorda la teva furgoneta.', title: 'La portada de la botiga d’ORMA al mòbil', hint: 'La botiga' },
      es: { l: 'La tienda', h: 'Primero eliges la furgoneta. Todo lo que viene después encaja.', p: 'La portada de la tienda, en el móvil. Tres idiomas, el precio en mono y un garaje que recuerda tu furgoneta.', title: 'La portada de la tienda de ORMA en el móvil', hint: 'La tienda' } } },
    { type: 'close', t: {
      en: { p: 'One cut in the O. <b>A whole brand, from the wheel cap to the store.</b>' },
      ca: { p: 'Un sol tall a la O. <b>Una marca sencera, de la tapa de la roda a la botiga.</b>' },
      es: { p: 'Un solo corte en la O. <b>Una marca entera, de la tapa de la rueda a la tienda.</b>' } } },
  ],
};

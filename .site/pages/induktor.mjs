// Case: Induktor — sim racing hardware, delivered in 10 days (the studio's record: hero chip, meta row and the #spd count).
// Unlike the other cases, the page *uses* the brand instead of only showing it:
//   · the air gap: the K assembles on scroll and stops with its 130-unit gap (#gap)
//   · motion is implied: a pinned scroll that brings the spinning motor to rest — spin → exposure → carbon plate (#spn)
//   · the window: the page is dimmed glass, a clear window follows the cursor / finger (#win)
//   · materials, not colours: the palette drawn to its real proportion, strips open on hover / focus (.mat)
//   · the shadow: the K is never printed, it is projected — a gobo shadow that travels with the scroll (#gobo)
// Behaviour: site.js (casePage → airGap, spinSeq, glassWin, gobo). Styles: assets/site/induktor.css.
// Source: the client's brand deliverables (Oct 2026). Product figures are still placeholders, so no frame with [XX] is used.
import { esc, A, url } from '../lib.mjs';
import { readFileSync } from 'node:fs';
import { C as SECTOR } from './leisure.mjs';
import { nextOf } from '../data.mjs';
import { T } from '../i18n.mjs';
import { head, end, ending } from '../layout.mjs';
import { chip, caseHero, meta, about, video, nextCase } from './case.mjs';

const K = 'work/induktor/induktor-assets/';
// The logotype's letters (I N D U K T O R) from the supplied outlines: the K's stem and arms are one letter.
const LETTERS = (() => {
  const d = readFileSync(new URL('../../' + K + 'logotype-bone.svg', import.meta.url), 'utf8').match(/ d="([^"]+)"/)[1];
  const parts = d.split(/ (?=M)/); // letters are separated by ' M'; holes (D, O) follow without a space
  return [...parts.slice(0, 4), parts[4] + ' ' + parts[5], ...parts.slice(6)];
})();

// The symbol, from the supplied outlines (never redrawn): stem = stator, arms = rotor, 130 units apart.
const STEM = 'M0 1400H400V0H0Z';
const ARMS = 'M530 1053.3V551L1232 0H1871L1093 611L1880 1400H1316L777 860Z';
const COPPER = '#B86B3C';

// Platform marks for the hero (small, grey on the dark photo). PlayStation, Xbox, Apple: Simple Icons (CC0);
// Windows: the perspective window. Each is an <svg role="img"> with its name.
const PLAT = [
  ['PlayStation', '0 0 24 24', 'M8.984 2.596v17.547l3.915 1.261V6.688c0-.69.304-1.151.794-.991.636.18.76.814.76 1.505v5.875c2.441 1.193 4.362-.002 4.362-3.152 0-3.237-1.126-4.675-4.438-5.827-1.307-.448-3.728-1.186-5.39-1.502zm4.656 16.241l6.296-2.275c.715-.258.826-.625.246-.818-.586-.192-1.637-.139-2.357.123l-4.205 1.5V14.98l.24-.085s1.201-.42 2.913-.615c1.696-.18 3.785.03 5.437.661 1.848.601 2.04 1.472 1.576 2.072-.465.6-1.622 1.036-1.622 1.036l-8.544 3.107V18.86zM1.807 18.6c-1.9-.545-2.214-1.668-1.352-2.32.801-.586 2.16-1.052 2.16-1.052l5.615-2.013v2.313L4.205 17c-.705.271-.825.632-.239.826.586.195 1.637.15 2.343-.12L8.247 17v2.074c-.12.03-.256.044-.39.073-1.939.331-3.996.196-6.038-.479z'],
  ['Xbox', '0 0 24 24', 'M4.102 21.033C6.211 22.881 8.977 24 12 24c3.026 0 5.789-1.119 7.902-2.967 1.877-1.912-4.316-8.709-7.902-11.417-3.582 2.708-9.779 9.505-7.898 11.417zm11.16-14.406c2.5 2.961 7.484 10.313 6.076 12.912C23.002 17.48 24 14.861 24 12.004c0-3.34-1.365-6.362-3.57-8.536 0 0-.027-.022-.082-.042-.063-.022-.152-.045-.281-.045-.592 0-1.985.434-4.805 3.246zM3.654 3.426c-.057.02-.082.041-.086.042C1.365 5.642 0 8.664 0 12.004c0 2.854.998 5.473 2.661 7.533-1.401-2.605 3.579-9.951 6.08-12.91-2.82-2.813-4.216-3.245-4.806-3.245-.131 0-.223.021-.281.046v-.002zM12 3.551S9.055 1.828 6.755 1.746c-.903-.033-1.454.295-1.521.339C7.379.646 9.659 0 11.984 0H12c2.334 0 4.605.646 6.766 2.085-.068-.046-.615-.372-1.52-.339C14.946 1.828 12 3.545 12 3.545v.006z'],
  ['Windows', '0 0 88 88', 'M0 12.4 35.7 7.6V42H0zM40.1 6.9 88 0v41.5H40.1zM0 45.7h35.7v34.6L0 75.3zM40.1 46.2H88V88l-47.9-6.8z'],
  ['Mac', '0 0 24 24', 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701'],
];
const plat = label => `<p class="sr">${esc(label)}</p><ul class="plat">${PLAT.map(([n, vb, d]) => `<li><svg viewBox="${vb}" role="img" aria-label="${n}"><path d="${d}"/></svg></li>`).join('')}</ul>`;

const C = {
  en: {
    title: 'Induktor — A sim racing brand in 10 days | INFINIT©',
    desc: 'Induktor, a sim racing hardware brand delivered in 10 days by INFINIT©: strategy, a K cut by the air gap of an induction motor, materials not colours, and the web.',
    sub: 'Brand identity and website, designed in 10 days.',
    webL: '06 · Website', webH: 'Four chapters, one story.',
    webP: 'The website tells the product the way the brand does — from the feeling to the machine, the science behind it and your own setup. Built so the product is always bigger than the words.',
    tabs: [['The feeling', 'Home'], ['The machine', 'Product'], ['The science', 'Technology'], ['Your setup', 'Configurator']],
    webHint: 'Scroll inside the screens — or let them run.', webAlt: n => `The Induktor website, ${n} page, full length`, webAltM: n => `The Induktor website, ${n} page, on a phone`,
    pres: ['The three main pages of the Induktor website', 'The Induktor website on phones'],
    preL: 'Case study — Induktor',
    rec: 'Record · 10 days', platL: 'Platforms: PlayStation, Xbox, Windows and Mac',
    h1: 'Nothing touches. <b>Everything moves.</b>',
    meta: [['Client', 'Induktor'], ['Studio', 'INFINIT©'], ['Sector', 'Sim racing · Direct drive hardware'], ['Scope', 'Strategy · Identity · Digital'], ['Delivered in', '10 days · studio record']],
    whoL: 'Who is Induktor', who: 'Induktor builds direct drive wheelbases, wheels and pedals for sim racing — PlayStation, Xbox, PC and Mac. The brief: a brand and a web presence that make the company read as what it is — an engineering company — and raise its perceived value in front of investors.',
    defL: 'The idea', quote: '“Induced reality — <b>every force on the track, delivered to your hands.”</b>',
    spdL: 'Brief to delivery', spdU: 'days', spdH: 'A whole brand, in ten days.',
    spdP: 'From the first brief to the complete brand in 10 days: strategy, logotype and symbol, design system, imagery direction, a four-page website and the logo animation. The studio’s fastest project yet.',
    gapL: '01 · The symbol', gapH: 'Stator, gap, rotor.',
    gapP: 'An inductor is a coil of copper that stores energy in a magnetic field. In an induction motor, force crosses from stator to rotor through a gap of air — nothing touches, and yet everything moves. So we cut the K the same way: its arms set free from the stem by exactly that gap. The R answers it at the end of the name.',
    gapN: 'The gap is drawn by the ground showing through — never by a line, a stroke or a second colour.',
    gapT: ['Stator', 'Rotor', 'Air gap'], gapAlt: 'The Induktor symbol: a K whose arms are separated from the stem by an air gap of 130 units',
    spnL: '02 · Imagery', spnH: 'Motion is implied, never illustrated.',
    spnP: 'One thing stays perfectly sharp — the hub, a hand, a rim — and the world moves around it. A black studio, a single hard key light, long exposures; copper only where real copper catches the light.',
    spn: ['Spin — rotational blur, hub sharp', 'Exposure — light trails on the axis', 'Carbon plate — stillness'],
    spnAlt: ['The Induktor motor spinning, only the hub sharp', 'The motor with light trails along its axis', 'The motor at rest, every detail sharp'],
    winL: '03 · Glass', winH: 'Glass reveals. It never decorates.',
    winP: 'The page is dimmed glass. The window you choose shows the product at full clarity — on the site it follows the cursor; on the wheel’s display it follows the torque.',
    winFine: 'Move the cursor to open the window', winTouch: 'Drag to move the window', winAlt: 'The copper windings inside the Induktor motor', winTag: 'Copper · the windings',
    matL: '04 · Colour', matH: 'Materials, not colours.',
    matP: 'Every tone is taken from the motor itself — the carbon housing, the anodised graphite, the machined chrome ring, the studio light around it — and the copper windings inside, used the way the motor uses them: rarely, and where it matters.',
    mat: ['Carbon', 'Graphite', 'Titanium', 'Chrome', 'Studio', 'Copper'],
    matN: 'Drawn to proportion: carbon and studio carry 80% of every surface, graphite, titanium and chrome build depth, copper stays under 3%.',
    typeL: 'Induktor’s typefaces', tDisplay: 'Display · capitals, always tracked', tText: 'Text · light, sentence case',
    gobL: '05 · Campaign', gobH: 'The K is never printed. It is projected.',
    gobP: 'A gobo in the key light: the symbol exists only as light and shadow — like the force it stands for.',
    vMark: 'The logotype, in motion', sysTag: 'Logo system', sysAlt: 'The Induktor logo system on carbon, studio and copper',
    frL: '07 · The identity', frH: 'Frame by frame.', drag: 'Drag ←→',
    fr: ['Key visual: Induced reality', 'The logotype', 'The symbol and the air gap', 'Typography', 'Colour: materials, not colours', 'Imagery and motion', 'Campaign: the shadow', 'Brand experience: the windings', 'Brand experience: the air gap', 'Brand experience: the end frame'],
  },
  ca: {
    title: 'Induktor — Una marca de sim racing en 10 dies | INFINIT©',
    desc: 'Induktor, marca de hardware de sim racing entregada en 10 dies per INFINIT©: estratègia, una K tallada per l’entreferro d’un motor d’inducció, materials i web.',
    sub: 'Identitat de marca i web, dissenyades en 10 dies.',
    webL: '06 · Web', webH: 'Quatre capítols, una sola història.',
    webP: 'La web explica el producte com ho fa la marca — de la sensació a la màquina, la ciència que hi ha al darrere i la teva pròpia configuració. Feta perquè el producte sempre sigui més gran que les paraules.',
    tabs: [['La sensació', 'Inici'], ['La màquina', 'Producte'], ['La ciència', 'Tecnologia'], ['La teva configuració', 'Configurador']],
    webHint: 'Desplaça’t dins les pantalles — o deixa-les córrer.', webAlt: n => `La web d’Induktor, pàgina ${n}, sencera`, webAltM: n => `La web d’Induktor, pàgina ${n}, en un mòbil`,
    pres: ['Les tres pàgines principals de la web d’Induktor', 'La web d’Induktor en mòbils'],
    preL: 'Cas d’estudi — Induktor',
    rec: 'Rècord · 10 dies', platL: 'Plataformes: PlayStation, Xbox, Windows i Mac',
    h1: 'Res no es toca. <b>Tot es mou.</b>',
    meta: [['Client', 'Induktor'], ['Estudi', 'INFINIT©'], ['Sector', 'Sim racing · Hardware direct drive'], ['Abast', 'Estratègia · Identitat · Digital'], ['Entregat en', '10 dies · rècord de l’estudi']],
    whoL: 'Qui és Induktor', who: 'Induktor fa bases direct drive, volants i pedals per a sim racing — PlayStation, Xbox, PC i Mac. L’encàrrec: una marca i una presència digital que facin llegir l’empresa com el que és — una empresa d’enginyeria — i que n’augmentin el valor percebut davant d’inversors.',
    defL: 'La idea', quote: '“Realitat induïda — <b>cada força de la pista, a les teves mans.”</b>',
    spdL: 'Del brief a l’entrega', spdU: 'dies', spdH: 'Una marca sencera, en deu dies.',
    spdP: 'Del primer brief a la marca completa en 10 dies: estratègia, logotip i símbol, sistema de disseny, direcció d’imatge, una web de quatre pàgines i l’animació del logotip. El projecte més ràpid de l’estudi.',
    gapL: '01 · El símbol', gapH: 'Estator, entreferro, rotor.',
    gapP: 'Un inductor és una bobina de coure que emmagatzema energia en un camp magnètic. En un motor d’inducció, la força passa de l’estator al rotor a través d’un espai d’aire — res no es toca i, tanmateix, tot es mou. Per això vam tallar la K de la mateixa manera: els braços se separen del pal exactament per aquest espai. La R li respon al final del nom.',
    gapN: 'L’entreferro el dibuixa el fons que es veu a través — mai una línia, un traç o un segon color.',
    gapT: ['Estator', 'Rotor', 'Entreferro'], gapAlt: 'El símbol d’Induktor: una K amb els braços separats del pal per un entreferro de 130 unitats',
    spnL: '02 · Imatge', spnH: 'El moviment se suggereix, mai no s’il·lustra.',
    spnP: 'Una sola cosa queda perfectament nítida — la boixa, una mà, una llanta — i el món es mou al seu voltant. Estudi negre, una sola llum dura, exposicions llargues; coure només on el coure real atrapa la llum.',
    spn: ['Gir — desenfocament rotatiu, boixa nítida', 'Exposició — traces de llum sobre l’eix', 'Placa de carboni — quietud'],
    spnAlt: ['El motor d’Induktor girant, només la boixa nítida', 'El motor amb traces de llum al llarg de l’eix', 'El motor en repòs, amb cada detall nítid'],
    winL: '03 · Vidre', winH: 'El vidre revela. Mai no decora.',
    winP: 'La pàgina és vidre enfosquit. La finestra que tries mostra el producte amb tota la nitidesa — a la web segueix el cursor; a la pantalla del volant segueix el parell.',
    winFine: 'Mou el cursor per obrir la finestra', winTouch: 'Arrossega per moure la finestra', winAlt: 'Les bobines de coure dins del motor d’Induktor', winTag: 'Coure · les bobines',
    matL: '04 · Color', matH: 'Materials, no colors.',
    matP: 'Cada to surt del mateix motor — la carcassa de carboni, el grafit anoditzat, l’anell de crom mecanitzat, la llum d’estudi que l’envolta — i el coure de les bobines, fet servir com el fa servir el motor: poc, i on importa.',
    mat: ['Carboni', 'Grafit', 'Titani', 'Crom', 'Estudi', 'Coure'],
    matN: 'A escala: carboni i estudi ocupen el 80% de cada superfície, grafit, titani i crom donen profunditat, el coure no passa del 3%.',
    typeL: 'Les tipografies d’Induktor', tDisplay: 'Display · majúscules, sempre espaiades', tText: 'Text · light, amb majúscula inicial',
    gobL: '05 · Campanya', gobH: 'La K no s’imprimeix mai. Es projecta.',
    gobP: 'Un gobo a la llum principal: el símbol només existeix com a llum i ombra — com la força que representa.',
    vMark: 'El logotip, en moviment', sysTag: 'Sistema de logotip', sysAlt: 'El sistema de logotip d’Induktor sobre carboni, estudi i coure',
    frL: '07 · La identitat', frH: 'Làmina a làmina.', drag: 'Arrossega ←→',
    fr: ['Imatge clau: Induced reality', 'El logotip', 'El símbol i l’entreferro', 'Tipografia', 'Color: materials, no colors', 'Imatge i moviment', 'Campanya: l’ombra', 'Experiència de marca: les bobines', 'Experiència de marca: l’entreferro', 'Experiència de marca: el tancament'],
  },
  es: {
    title: 'Induktor — Una marca de sim racing en 10 días | INFINIT©',
    desc: 'Induktor, marca de hardware de sim racing entregada en 10 días por INFINIT©: estrategia, una K cortada por el entrehierro de un motor de inducción, materiales y web.',
    sub: 'Identidad de marca y web, diseñadas en 10 días.',
    webL: '06 · Web', webH: 'Cuatro capítulos, una sola historia.',
    webP: 'La web cuenta el producto como lo hace la marca — de la sensación a la máquina, la ciencia que hay detrás y tu propia configuración. Hecha para que el producto siempre sea más grande que las palabras.',
    tabs: [['La sensación', 'Inicio'], ['La máquina', 'Producto'], ['La ciencia', 'Tecnología'], ['Tu configuración', 'Configurador']],
    webHint: 'Desplázate dentro de las pantallas — o déjalas correr.', webAlt: n => `La web de Induktor, página ${n}, completa`, webAltM: n => `La web de Induktor, página ${n}, en un móvil`,
    pres: ['Las tres páginas principales de la web de Induktor', 'La web de Induktor en móviles'],
    preL: 'Caso de estudio — Induktor',
    rec: 'Récord · 10 días', platL: 'Plataformas: PlayStation, Xbox, Windows y Mac',
    h1: 'Nada se toca. <b>Todo se mueve.</b>',
    meta: [['Cliente', 'Induktor'], ['Estudio', 'INFINIT©'], ['Sector', 'Sim racing · Hardware direct drive'], ['Alcance', 'Estrategia · Identidad · Digital'], ['Entregado en', '10 días · récord del estudio']],
    whoL: 'Quién es Induktor', who: 'Induktor fabrica bases direct drive, volantes y pedales para sim racing — PlayStation, Xbox, PC y Mac. El encargo: una marca y una presencia digital que hagan leer la empresa como lo que es — una empresa de ingeniería — y que aumenten su valor percibido ante inversores.',
    defL: 'La idea', quote: '“Realidad inducida — <b>cada fuerza de la pista, en tus manos.”</b>',
    spdL: 'Del brief a la entrega', spdU: 'días', spdH: 'Una marca entera, en diez días.',
    spdP: 'Del primer brief a la marca completa en 10 días: estrategia, logotipo y símbolo, sistema de diseño, dirección de imagen, una web de cuatro páginas y la animación del logotipo. El proyecto más rápido del estudio.',
    gapL: '01 · El símbolo', gapH: 'Estátor, entrehierro, rotor.',
    gapP: 'Un inductor es una bobina de cobre que almacena energía en un campo magnético. En un motor de inducción, la fuerza pasa del estátor al rotor a través de un espacio de aire — nada se toca y, sin embargo, todo se mueve. Por eso cortamos la K del mismo modo: sus brazos se separan del asta exactamente por ese espacio. La R le responde al final del nombre.',
    gapN: 'El entrehierro lo dibuja el fondo que se ve a través — nunca una línea, un trazo o un segundo color.',
    gapT: ['Estátor', 'Rotor', 'Entrehierro'], gapAlt: 'El símbolo de Induktor: una K con los brazos separados del asta por un entrehierro de 130 unidades',
    spnL: '02 · Imagen', spnH: 'El movimiento se sugiere, nunca se ilustra.',
    spnP: 'Una sola cosa queda perfectamente nítida — el buje, una mano, una llanta — y el mundo se mueve a su alrededor. Estudio negro, una única luz dura, exposiciones largas; cobre solo donde el cobre real atrapa la luz.',
    spn: ['Giro — desenfoque rotativo, buje nítido', 'Exposición — trazos de luz sobre el eje', 'Placa de carbono — quietud'],
    spnAlt: ['El motor de Induktor girando, solo el buje nítido', 'El motor con trazos de luz a lo largo del eje', 'El motor en reposo, con cada detalle nítido'],
    winL: '03 · Cristal', winH: 'El cristal revela. Nunca decora.',
    winP: 'La página es cristal oscurecido. La ventana que eliges muestra el producto con toda su nitidez — en la web sigue al cursor; en la pantalla del volante sigue al par.',
    winFine: 'Mueve el cursor para abrir la ventana', winTouch: 'Arrastra para mover la ventana', winAlt: 'Las bobinas de cobre dentro del motor de Induktor', winTag: 'Cobre · las bobinas',
    matL: '04 · Color', matH: 'Materiales, no colores.',
    matP: 'Cada tono sale del propio motor — la carcasa de carbono, el grafito anodizado, el anillo de cromo mecanizado, la luz de estudio que lo rodea — y el cobre de las bobinas, usado como lo usa el motor: poco, y donde importa.',
    mat: ['Carbono', 'Grafito', 'Titanio', 'Cromo', 'Estudio', 'Cobre'],
    matN: 'A escala: carbono y estudio ocupan el 80% de cada superficie, grafito, titanio y cromo dan profundidad, el cobre no pasa del 3%.',
    typeL: 'Las tipografías de Induktor', tDisplay: 'Display · mayúsculas, siempre espaciadas', tText: 'Texto · light, con mayúscula inicial',
    gobL: '05 · Campaña', gobH: 'La K nunca se imprime. Se proyecta.',
    gobP: 'Un gobo en la luz principal: el símbolo solo existe como luz y sombra — como la fuerza que representa.',
    vMark: 'El logotipo, en movimiento', sysTag: 'Sistema de logotipo', sysAlt: 'El sistema de logotipo de Induktor sobre carbono, estudio y cobre',
    frL: '07 · La identidad', frH: 'Lámina a lámina.', drag: 'Arrastra ←→',
    fr: ['Imagen clave: Induced reality', 'El logotipo', 'El símbolo y el entrehierro', 'Tipografía', 'Color: materiales, no colores', 'Imagen y movimiento', 'Campaña: la sombra', 'Experiencia de marca: las bobinas', 'Experiencia de marca: el entrehierro', 'Experiencia de marca: el cierre'],
  },
};

// Materials in the order of the brand's colour frame; w = share of the strip row (carbon + studio 80%, copper < 3%).
const MAT = [['#0B0B0C', 40, 1], ['#161719', 7, 1], ['#8E9094', 5, 1], ['#C9CBCE', 5, 0], ['#ECECEC', 40, 0], [COPPER, 3, 1]];
const FR = ['f-key-visual', 'f-logotype', 'f-symbol', 'f-typography', 'f-colour', 'f-motion', 'f-shadow', 'x-windings', 'x-air-gap', 'x-end'];
const SPN = ['spin', 'exposure', 'carbon'];
// The website: four pages, each a full-length desktop screen and its phone version.
const WEB = ['home', 'product', 'technology', 'configurator'];

const img = (s, alt, extra = '') => `<div class="img"${extra}><img src="${A(K + s + '.webp')}" alt="${esc(alt)}" loading="lazy" draggable="false"></div>`;

export function induktor(ctx) {
  const { lang } = ctx, c = C[lang], t = T[lang];

  // The record: brief to delivery in 10 days — a lap-timer count (00 → 10) and ten day marks lighting up (static without JS / reduced motion).
  const spd = `<section class="dark spd" id="spd"><div class="spd-n" aria-hidden="true"><b data-to="10">10</b><span>${esc(c.spdU)}</span></div>
<div class="spd-t"><span class="lbl">${esc(c.spdL)}</span><h2 class="h2" data-lines>${esc(c.spdH)}</h2><p>${esc(c.spdP)}</p></div>
<ol class="spd-d" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<li style="--i:${i}"><span>D${String(i + 1).padStart(2, '0')}</span></li>`).join('')}</ol></section>`;

  // 01 · The air gap — the symbol in SVG; the arms (rotor) slide in and stop 130 units from the stem.
  const gap = `<section class="blk gap-sec" id="gap-sec"><div class="gap" id="gap">
<div class="gap-v"><svg class="gap-k" viewBox="-60 -230 2000 2010" role="img" aria-label="${esc(c.gapAlt)}">
<g class="gap-a" aria-hidden="true"><rect x="400" y="-60" width="130" height="1560" fill="${COPPER}" opacity=".14"/><path d="M400-60V1560M530-60V1560" stroke="${COPPER}" stroke-width="5"/>
<text x="200" y="-110" text-anchor="middle">${esc(c.gapT[0].toUpperCase())}</text><text x="1205" y="-110" text-anchor="middle">${esc(c.gapT[1].toUpperCase())}</text>
<text class="cu" x="400" y="1690">130 · ${esc(c.gapT[2].toUpperCase())}</text></g>
<path class="gap-s" d="${STEM}"/><path class="gap-r" d="${ARMS}"/></svg></div>
<div class="gap-t rv"><span class="lbl">${esc(c.gapL)}</span><h2 class="h2" data-lines>${esc(c.gapH)}</h2><p>${esc(c.gapP)}</p><p class="gap-n">${esc(c.gapN)}</p></div>
</div></section>`;

  // 02 · Motion is implied — pinned; the scroll brings the motor to rest (static three-up without JS / with reduced motion).
  const spn = `<section class="dark spn" id="spn" style="margin-top:clamp(90px,11vw,170px)"><div class="spn-s">
<div class="spn-ls">${SPN.map((s, i) => `<div class="img spn-l"><img src="${A(K + s + '.webp')}" alt="${esc(c.spnAlt[i])}" loading="lazy"></div>`).join('')}</div>
<div class="spn-t"><span class="lbl">${esc(c.spnL)}</span><h2 class="h2">${esc(c.spnH)}</h2><p>${esc(c.spnP)}</p></div>
<ol class="spn-k">${c.spn.map((s, i) => `<li${i ? '' : ' class="on"'}><span>0${i + 1}</span>${esc(s)}</li>`).join('')}</ol><div class="spn-p" aria-hidden="true"><i></i></div>
</div></section>`;

  // 03 · The window — dimmed glass; a clear window follows the pointer (drifts on its own until touched; arrows move it).
  const win = `<section class="dark win" id="win"><div class="win-h"><div><span class="lbl">${esc(c.winL)}</span><h2 class="h2" data-lines>${esc(c.winH)}</h2></div><p>${esc(c.winP)}</p></div>
<div class="win-s" tabindex="0" role="img" aria-label="${esc(c.winAlt)}"><img class="win-b" src="${A(K + 'copper.webp')}" alt="" loading="lazy"><img class="win-c" src="${A(K + 'copper.webp')}" alt="" loading="lazy">
<div class="win-f" aria-hidden="true"><span class="lbl">${esc(c.winTag)}</span></div><span class="win-hint lbl" aria-hidden="true" data-fine="${esc(c.winFine)}" data-touch="${esc(c.winTouch)}">${esc(c.winTouch)}</span></div></section>`;

  // 04 · Materials, not colours — strips at the real proportion, a legend that always shows every name and value.
  const mat = `<section class="blk"><div class="sh"><div><span class="lbl">${esc(c.matL)}</span><h2 class="h2" data-lines>${esc(c.matH)}</h2></div></div>
<p class="mat-p rv">${esc(c.matP)}</p>
<ul class="mat rv">${MAT.map(([hex, w, light], i) => `<li tabindex="0" class="${w < 10 ? 'n' : ''}${light ? ' lt' : ''}" style="--w:${w};background:${hex}"><b>${esc(c.mat[i])}</b><span>${hex}</span></li>`).join('')}</ul>
<p class="mat-n">${esc(c.matN)}</p>
<div class="tpf rv"><div><span class="lbl">${esc(c.typeL)}</span><span class="aa" aria-hidden="true">Aa</span></div><div><ul><li>Retimoa Straight <span>${esc(c.tDisplay)}</span></li><li style="font-weight:300">Hanken Grotesk <span>${esc(c.tText)}</span></li></ul></div></div></section>`;

  // 05 · The shadow — a gobo K on the studio ground, travelling with the scroll (and the pointer).
  const gobo = `<section class="gobo" id="gobo" style="margin-top:clamp(90px,11vw,170px)"><svg class="gobo-k" viewBox="0 0 1880 1400" aria-hidden="true"><path d="${STEM}"/><path d="${ARMS}"/></svg>
<div class="gobo-t"><span class="lbl">${esc(c.gobL)}</span><h2 class="h2" data-lines>${esc(c.gobH)}</h2><p>${esc(c.gobP)}</p></div></section>`;

  // 06 · The logotype in motion + the logo system, then the identity frames in a drag carousel.
  const mark = `<section class="blk"><div class="vids">
${video({ file: K + 'logo-reveal.mp4', poster: K + 'logo-reveal-poster.webp', label: c.vMark })}
<div class="vd rv" style="transition-delay:.06s"><img src="${A(K + 'f-logo-system.webp')}" alt="${esc(c.sysAlt)}" loading="lazy"><span class="chip">${esc(c.sysTag)}</span></div>
</div></section>`;
  const frames = `<section class="blk"><div class="sh"><div><span class="lbl">${esc(c.frL)}</span><h2 class="h2" data-lines>${esc(c.frH)}</h2></div><span class="lbl" aria-hidden="true">${esc(c.drag)}</span></div>
<div class="car fr" id="art" data-cur="${esc(t.cDrag)}"><div class="car-t">${[0, 1, 2].map(k => FR.map((s, i) => img(s, k === 1 ? c.fr[i] : '', k === 1 ? '' : ' aria-hidden="true"')).join('')).join('')}</div></div></section>`;

  // 06 · The website — four chapters as tabs; each shows the full-length page in a browser frame and on a phone,
  // scrolling on their own (in step) until the visitor scrolls them; reduced motion: no auto-scroll.
  const web = `<section class="blk ws" id="ws"><div class="sh"><div><span class="lbl">${esc(c.webL)}</span><h2 class="h2" data-lines>${esc(c.webH)}</h2></div><p class="ws-p">${esc(c.webP)}</p></div>
<div class="ws-tabs" role="tablist" aria-label="${esc(c.webH)}">${c.tabs.map(([n, pg], i) => `<button type="button" role="tab" id="ws-t${i}" aria-controls="ws-p${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}><span>0${i + 1}</span><b>${esc(n)}</b><small>${esc(pg)}</small></button>`).join('')}</div>
${WEB.map((w, i) => `<div class="ws-st" role="tabpanel" id="ws-p${i}" aria-labelledby="ws-t${i}"${i ? ' hidden' : ''}>
<div class="ws-d"><div class="ws-bar" aria-hidden="true"><i></i><i></i><i></i><span>Induktor — ${esc(c.tabs[i][1])}</span></div><div class="ws-sc" tabindex="0"><img src="${A(K + 'site-' + w + '.webp')}" alt="${esc(c.webAlt(c.tabs[i][1].toLowerCase()))}" loading="lazy"></div></div>
<div class="ws-m"><div class="ws-sc" tabindex="-1"><img src="${A(K + 'site-m-' + w + '.webp')}" alt="${esc(c.webAltM(c.tabs[i][1].toLowerCase()))}" loading="lazy"></div></div>
</div>`).join('\n')}
<p class="lbl ws-h">${esc(c.webHint)}</p>
<div class="ws-g">${['web-three-pages', 'web-mobile'].map((f, i) => `<div class="img rv"${i ? ' style="transition-delay:.06s"' : ''}><img src="${A(K + f + '.webp')}" alt="${esc(c.pres[i])}" loading="lazy"></div>`).join('')}</div></section>`;

  // Preloader mark (site.js › pre): the Induktor logotype, one path per letter so they rise one by one like INFINIT©'s.
  const preMark = `<template id="pre-mark" data-label="${esc(c.preL)}"><svg class="wm" viewBox="0 0 17370 1400" aria-hidden="true" focusable="false">${LETTERS.map(d => `<path d="${d}"/>`).join('')}</svg></template>`;

  const body = [
    preMark,
    caseHero(ctx, { img: K + 'spin.webp', logo: K + 'logotype-bone.svg', logoStyle: ' style="height:clamp(14px,1.5vw,22px)"', name: 'Induktor', h1: c.h1, after: `<p class="ch-sub">${esc(c.sub)}</p>` + plat(c.platL),
      chips: chip('strategy', lang) + chip('brand', lang) + chip('digital', lang) + `<span class="chip">${esc(c.rec)}</span>` }),
    meta(c.meta.map((r, i) => i === 2 ? [...r, [url(lang, 'leisure'), SECTOR[lang].lbl]] : r)),
    about(c),
    spd, gap, spn, win, mat, gobo, mark, web, frames,
    nextCase(ctx, nextOf('induktor')),
    ending(ctx, { cls: 'afternx' }),
  ].join('\n');

  return head(ctx, { title: c.title, desc: c.desc, og: '/assets/site/og/induktor.jpg', css: ['inner', 'induktor'] }) +
    `\n<main id="main">\n${body}\n</main>\n` + end(ctx);
}

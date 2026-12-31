// Burgs: a brand concept by INFINIT© (not a real venue: nothing here says it exists or will open).
// First case with the story layout (.site/pages/story.mjs). Brand kit and sources: project files clients/burgs/kit/.
const wm = 'burgs-wordmark.svg';
export default {
  slug: 'burgs',
  name: 'Burgs',
  sec: 'food',
  services: ['brand', 'content', 'digital'],
  layout: 'story',
  home: ['Relats', 'Induktor'], // home carousel: after Relats, next to Induktor (same row in the grid)
  d: { en: 'a burger with a Peking accent', ca: 'burger amb accent de Pequín', es: 'burger con acento de Pekín' },
  hero: 'on.webp',
  logo: 'burgs-logo-white.svg',
  card: { img: 'on.webp', g: ['anec.webp', 'capsa.webp'] },
  facts: { sector: { en: 'Food · Restaurants', ca: 'Alimentació · Restauració', es: 'Alimentación · Restauración' } },
  copy: {
    en: { title: 'Burgs — Brand concept for a burger with a Peking accent | INFINIT©', desc: 'Burgs, a brand concept by INFINIT©: a classic burger with a Peking accent. Identity, packaging, art direction, motion, social and web.',
      h1: 'A burger with a Peking accent.',
      meta: [['Brand', 'Burgs'], ['Type', 'Brand concept'], ['Sector', 'Food · Restaurants'], ['Scope', 'Identity · Packaging · Art direction · Motion · Web']] },
    ca: { title: 'Burgs — Concepte de marca d’una burger amb accent de Pequín | INFINIT©', desc: 'Burgs, un concepte de marca d’INFINIT©: una hamburguesa clàssica amb accent de Pequín. Identitat, packaging, direcció d’art, moviment, xarxes i web.',
      h1: 'Una hamburgueseria amb accent de Pequín.',
      meta: [['Marca', 'Burgs'], ['Tipus', 'Concepte de marca'], ['Sector', 'Alimentació · Restauració'], ['Abast', 'Identitat · Packaging · Direcció d’art · Moviment · Web']] },
    es: { title: 'Burgs — Concepto de marca de una burger con acento de Pekín | INFINIT©', desc: 'Burgs, un concepto de marca de INFINIT©: una hamburguesa clásica con acento de Pekín. Identidad, packaging, dirección de arte, movimiento, redes y web.',
      h1: 'Una hamburguesería con acento de Pekín.',
      meta: [['Marca', 'Burgs'], ['Tipo', 'Concepto de marca'], ['Sector', 'Alimentación · Restauración'], ['Alcance', 'Identidad · Packaging · Dirección de arte · Movimiento · Web']] },
  },
  blocks: [
    { type: 'hero', img: 'on.webp', off: 'off.webp', sounds: { on: 'retol-encendre.mp3', off: 'retol-apagar.mp3' }, t: {
      en: { l: 'Burgs · Brand concept', alt: 'The Burgs shopfront at night, with the sign lit', sw: ['Turn the sign off', 'Turn the sign on'] },
      ca: { l: 'Burgs · Concepte de marca', alt: 'La façana de Burgs de nit, amb el rètol encès', sw: ['Apaga el rètol', 'Encén el rètol'] },
      es: { l: 'Burgs · Concepto de marca', alt: 'La fachada de Burgs de noche, con el rótulo encendido', sw: ['Apaga el rótulo', 'Enciende el rótulo'] } } },
    { type: 'statement', t: {
      en: { p: 'A classic burger and a Peking duck. <b>The brand had to be serious, clean and a little Chinese, without dressing up as a Chinese restaurant.</b>' },
      ca: { p: 'Una hamburguesa clàssica i un ànec a la pequinesa. <b>La marca havia de ser seriosa, neta i una mica xinesa, sense disfressar-se de restaurant xinès.</b>' },
      es: { p: 'Una hamburguesa clásica y un pato pekinés. <b>La marca tenía que ser seria, limpia y un poco china, sin disfrazarse de restaurante chino.</b>' } } },
    { type: 'photo', img: 'anec.webp', tall: true, t: {
      en: { alt: 'Peking duck burger on white paper', cap: 'The signature: Peking duck.' },
      ca: { alt: 'Burger d’ànec a la pequinesa sobre paper blanc', cap: 'La insígnia: ànec a la pequinesa.' },
      es: { alt: 'Burger de pato pekinés sobre papel blanco', cap: 'La insignia: pato pekinés.' } } },
    { type: 'mark', logo: wm, tiles: [['#FF2A14', '#111213', wm], ['#E4CAB6', '#111213', wm], ['#F4F1EA', '#111213', 'burgs-zh.svg']], t: {
      en: { l: 'The logo', l2: 'Squared and slanted', p: 'A wordmark with straight corners and even spacing. It works on a box, on a sign and at 16 pixels.', alts: ['Burgs in black on red', 'Burgs in black on pink beige', 'Burgs with 汉堡 (burger) underneath'] },
      ca: { l: 'El logo', l2: 'Escairat i inclinat', p: 'Un wordmark de cantonades rectes, amb l’espai igualat. Va bé en una capsa, en un rètol i en 16 píxels.', alts: ['Burgs en negre sobre vermell', 'Burgs en negre sobre beix rosat', 'Burgs amb 汉堡 (hamburguesa) a sota'] },
      es: { l: 'El logo', l2: 'Escuadrado e inclinado', p: 'Un wordmark de esquinas rectas, con el espacio igualado. Funciona en una caja, en un rótulo y a 16 píxeles.', alts: ['Burgs en negro sobre rojo', 'Burgs en negro sobre beige rosado', 'Burgs con 汉堡 (hamburguesa) debajo'] } } },
    { type: 'palette', colors: [['#E4CAB6', '#111213', 46], ['#111213', '#F4F1EA', 26], ['#F4F1EA', '#111213', 18], ['#FF2A14', '#111213', 10]], t: {
      en: { alt: 'The palette at its real proportion: pink beige, black, off-white and a touch of red', names: [['Pink beige', 'The tiles'], ['Black', 'The type'], ['Off-white', 'The paper'], ['Red', 'Just a touch']] },
      ca: { alt: 'La paleta en proporció: beix rosat, negre, blanc trencat i un vermell just', names: [['Beix rosat', 'La rajola'], ['Negre', 'La lletra'], ['Blanc trencat', 'El paper'], ['Vermell', 'Just']] },
      es: { alt: 'La paleta en proporción: beige rosado, negro, blanco roto y un rojo justo', names: [['Beige rosado', 'El azulejo'], ['Negro', 'La letra'], ['Blanco roto', 'El papel'], ['Rojo', 'Justo']] } } },
    { type: 'pair', imgs: ['capsa.webp', 'capses.webp'], t: {
      en: { alts: ['Red burger box with the black logo', 'Red boxes stacked'] },
      ca: { alts: ['Capsa de burger vermella amb el logo negre', 'Capses vermelles apilades'] },
      es: { alts: ['Caja de burger roja con el logo negro', 'Cajas rojas apiladas'] } } },
    { type: 'line', t: {
      en: { l: 'Packaging', p: 'The box is red and the type is black. Everything else is white: the colour is kept for what you take away.' },
      ca: { l: 'Packaging', p: 'La capsa és vermella i la lletra, negra. Tota la resta és blanca: el color es guarda per al que t’emportes.' },
      es: { l: 'Packaging', p: 'La caja es roja y la letra, negra. Todo lo demás es blanco: el color se guarda para lo que te llevas.' } } },
    { type: 'rail', items: [{ img: 'carta.webp' }, { img: 'patates.webp' }, { img: 'begudes.webp' }, { img: 'cervesa.webp' }, { img: 'emportar.webp' }, { img: 'bossa.webp' }], t: {
      en: { h: 'Everything that leaves the counter.', caps: ['The menu', 'Fries: pouch, box and bag', 'Cup, tea, beer and can', 'Its own rice beer', 'Takeaway', 'The bag'] },
      ca: { h: 'Tot el que surt del taulell.', caps: ['La carta', 'Patates: sobre, caixa i bossa', 'Got, te, cervesa i llauna', 'Cervesa d’arròs pròpia', 'Per emportar', 'La bossa'] },
      es: { h: 'Todo lo que sale del mostrador.', caps: ['La carta', 'Patatas: sobre, caja y bolsa', 'Vaso, té, cerveza y lata', 'Cerveza de arroz propia', 'Para llevar', 'La bolsa'] } } },
    { type: 'photo', img: 'interior.webp', tall: true, t: {
      en: { alt: 'The Burgs counter with pink beige tiles, red boxes and bottles', cap: 'The interior, with the same tiles as the shopfront.' },
      ca: { alt: 'Barra de Burgs amb rajola beix rosat, capses vermelles i ampolles', cap: 'L’interior, amb la mateixa rajola que la façana.' },
      es: { alt: 'Barra de Burgs con azulejo beige rosado, cajas rojas y botellas', cap: 'El interior, con el mismo azulejo que la fachada.' } } },
    { type: 'rail', items: [{ img: '12-jaqueta.webp' }, { img: '13-gorra.webp' }, { img: '14-tote.webp' }, { img: '15-bastonets.webp' }, { img: '16-got.webp' }, { img: '17-encenedor.webp' }], t: {
      en: { h: 'Take the brand home.', caps: ['The jacket', 'The cap', 'The tote bag', 'The chopsticks', 'The beer glass', 'The lighter'] },
      ca: { h: 'Per endur-se la marca.', caps: ['La jaqueta', 'La gorra', 'La bossa de roba', 'Els bastonets', 'El got', 'L’encenedor'] },
      es: { h: 'Para llevarse la marca.', caps: ['La chaqueta', 'La gorra', 'La bolsa de tela', 'Los palillos', 'El vaso', 'El mechero'] } } },
    { type: 'rail', dark: true, items: [{ video: 'facana.mp4', poster: 'facana-poster.jpg' }, { video: 'm-03-anec.mp4' }, { video: 'm-02-gota.mp4' }, { video: 'm-04-sal.mp4' }, { video: 'm-01-capsa.mp4' }, { video: 'm-05-barra.mp4' }, { video: 'm-06-facana.mp4' }], t: {
      en: { h: 'In motion.', l: '4:5 micro videos', caps: ['The sign lights up', 'The duck, up close', 'The beer, cold', 'Salt and pepper', 'The box', 'The counter', 'A rainy day'] },
      ca: { h: 'En moviment.', l: 'Microvídeos 4:5', caps: ['El rètol s’encén', 'L’ànec, de prop', 'La cervesa, freda', 'Sal i pebre', 'La capsa', 'La barra', 'Dia de pluja'] },
      es: { h: 'En movimiento.', l: 'Microvídeos 4:5', caps: ['El rótulo se enciende', 'El pato, de cerca', 'La cerveza, fría', 'Sal y pimienta', 'La caja', 'La barra', 'Día de lluvia'] } } },
    { type: 'rail', dark: true, tight: true, ratio: '1/1', items: [{ video: '02-retol.mp4' }, { video: '04-hanbao-burgs.mp4' }, { video: '05-segell.mp4' }], t: {
      en: { h: 'The logo, in three gestures.', l: 'Logo animations', caps: ['Sign', '汉堡 → Burgs', 'Seal'] },
      ca: { h: 'El logo, en tres gestos.', l: 'Animacions del logo', caps: ['Rètol', '汉堡 → Burgs', 'Segell'] },
      es: { h: 'El logo, en tres gestos.', l: 'Animaciones del logo', caps: ['Rótulo', '汉堡 → Burgs', 'Sello'] } } },
    { type: 'social', imgs: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `ig-${i}.webp`), t: {
      en: { l: 'Instagram', h: 'One idea per post, three per row.', p: 'Photos, the menu and the Chinese characters, alternated so the profile reads at a glance.' },
      ca: { l: 'Instagram', h: 'Un post per idea, tres per fila.', p: 'Fotos, la carta i els caràcters xinesos, alternats perquè el perfil es llegeixi d’un cop d’ull.' },
      es: { l: 'Instagram', h: 'Un post por idea, tres por fila.', p: 'Fotos, la carta y los caracteres chinos, alternados para que el perfil se lea de un vistazo.' } } },
    { type: 'web', src: 'work/burgs/burgs-assets/web/proto.html', bg: '#E4CAB6', fg: '#111213', t: {
      en: { l: 'The website', h: 'The website, in your hand.', p: 'One page: the shopfront, the menu and the brand. Scroll it to see it all.', title: 'The Burgs website', hint: 'Scroll the site' },
      ca: { l: 'La web', h: 'La web, dins del mòbil.', p: 'Una sola pàgina: la façana, la carta i la marca. Llisca-la per veure-la sencera.', title: 'La web de Burgs', hint: 'Llisca la web' },
      es: { l: 'La web', h: 'La web, dentro del móvil.', p: 'Una sola página: la fachada, la carta y la marca. Deslízala para verla entera.', title: 'La web de Burgs', hint: 'Desliza la web' } } },
    { type: 'close', t: {
      en: { p: 'A burger with a Chinese accent. <b>A whole brand, from the sign to the box.</b>' },
      ca: { p: 'Burger amb accent xinès. <b>Una marca sencera, del rètol a la capsa.</b>' },
      es: { p: 'Burger con acento chino. <b>Una marca entera, del rótulo a la caja.</b>' } } },
  ],
};

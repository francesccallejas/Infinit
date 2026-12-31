// Story case page (layout: 'story' in .site/cases/<slug>.mjs): the case told with the brand's own material instead
// of with paragraphs. INFINIT©'s system stays (Satoshi, monochrome, Sand); the client brings the imagery, the colour
// and the rhythm. First used by Burgs (maqueta: /mnt/project-files/infinit-web/cas-v3/). Styles: story.css;
// behaviour (sign switch with sound, rails, phone auto-scroll, video play/pause): site.js › story().
import { readFileSync } from 'node:fs';
import { esc, A, url } from '../lib.mjs';
import { T } from '../i18n.mjs';
import { nextOf } from '../data.mjs';
import { head, end, ending } from '../layout.mjs';
import { nextCase } from './case.mjs';
import { asset } from '../cases.mjs';
import { sectorName } from './sectors.mjs';

const ROOT = new URL('../../', import.meta.url);
const NAV = { en: ['Previous', 'Next'], ca: ['Anterior', 'Següent'], es: ['Anterior', 'Siguiente'] };

export function story(ctx, k) {
  const { lang } = ctx, c = k.copy[lang];
  const F = f => A(asset(k, f));
  // A client SVG inlined so it takes currentColor (the tile decides the colour).
  const svg = (f, label) => readFileSync(new URL(asset(k, f), ROOT), 'utf8')
    .replace(/<\?xml[^>]*>/, '').replace(/\s(xmlns:\w+|width|height)="[^"]*"/g, '')
    .replace(/fill="#[0-9a-fA-F]{3,6}"/g, 'fill="currentColor"')
    .replace('<svg', `<svg role="img" aria-label="${esc(label)}"`);
  const media = (it, alt) => it.video
    ? `<video data-src="${F(it.video)}"${it.poster ? ` poster="${F(it.poster)}"` : ''} muted loop playsinline preload="none" aria-label="${esc(alt)}"></video>`
    : `<img src="${F(it.img)}" alt="${esc(alt)}" loading="lazy" draggable="false">`;
  let rails = 0;
  const railNav = id => `<div class="sy-nav">${NAV[lang].map((l, i) => `<button type="button" data-rail="${id}" data-d="${i ? 1 : -1}" aria-label="${l}">${i ? '→' : '←'}</button>`).join('')}</div>`;

  const B = {
    // The brand's own moment, full screen. With `off` it's a switch (two photos + optional sounds).
    hero: (b, x) => `<header class="sy-hero" id="top"${b.off ? ' data-on="true"' : ''}><div class="sy-hi"><img class="on" src="${F(b.img)}" alt="${esc(x.alt)}" fetchpriority="high">${b.off ? `<img class="off" src="${F(b.off)}" alt="" aria-hidden="true">` : ''}</div>
<div class="sy-hx"><a class="sy-back" href="${url(lang, 'workidx')}">← ${esc(T[lang].allWork)}</a><span class="lbl">${esc(x.l)}</span><h1>${c.h1}</h1>${b.off ? `<button class="sy-sw" type="button" aria-pressed="true" data-on="${esc(x.sw[0])}" data-off="${esc(x.sw[1])}"${b.sounds ? ` data-snd-on="${F(b.sounds.on)}" data-snd-off="${F(b.sounds.off)}"` : ''}><i></i><span>${esc(x.sw[0])}</span></button>` : ''}</div></header>`,
    statement: (b, x) => `<section class="sy-st" id="case"><p class="sy-big rv">${x.p}</p>
<div class="sy-meta rv">${c.meta.map(([kk, v]) => /^sector$/i.test(kk)
      ? `<div><span>${esc(kk)}</span><a href="${url(lang, k.sec)}">${esc(sectorName(k.sec, lang))}</a></div>` : `<div><span>${esc(kk)}</span>${esc(v)}</div>`).join('')}</div></section>`,
    photo: (b, x) => `<figure class="sy-ph sy-full${b.tall ? ' tall' : ''}">${media(b, x.alt)}${x.cap ? `<figcaption>${esc(x.cap)}</figcaption>` : ''}</figure>`,
    pair: (b, x) => `<div class="sy-pair">${b.imgs.map((f, i) => `<figure class="sy-ph">${media({ img: f }, x.alts[i])}</figure>`).join('')}</div>`,
    line: (b, x) => `<div class="sy-line"><span class="lbl">${esc(x.l)}</span><p class="rv">${esc(x.p)}</p></div>`,
    mark: (b, x) => `<section class="sy-mark dark"><span class="lbl">${esc(x.l)}</span><div class="sy-wm rv">${svg(b.logo, k.name)}</div>
<div class="sy-line flat"><span class="lbl">${esc(x.l2)}</span><p>${esc(x.p)}</p></div>
<div class="sy-tiles">${b.tiles.map(([bg, fg, f], i) => `<figure style="background:${bg};color:${fg}">${svg(f, x.alts[i])}</figure>`).join('')}</div></section>`,
    palette: (b, x) => `<div class="sy-pal" role="img" aria-label="${esc(x.alt)}">${b.colors.map(([hex, fg, flex], i) => `<div style="flex:${flex};background:${hex};color:${fg}">${esc(x.names[i][0])}<span>${esc(x.names[i][1])} · ${hex}</span></div>`).join('')}</div>`,
    rail: (b, x) => { const id = `rail${++rails}`; return `<section class="sy-rail${b.dark ? ' dark' : ''}${b.tight ? ' tight' : ''}"><div class="sy-rh"><h2>${esc(x.h)}</h2>${x.l ? `<span class="lbl">${esc(x.l)}</span>` : railNav(id)}</div>
<div class="sy-strip" id="${id}" tabindex="0" style="--r:${b.ratio || '4/5'}">${b.items.map((it, i) => `<figure><div class="sy-ph">${media(it, x.caps[i])}</div><p>${esc(x.caps[i])}</p></figure>`).join('')}</div></section>`; },
    social: (b, x) => `<section class="sy-two"><div><span class="lbl">${esc(x.l)}</span><h2>${esc(x.h)}</h2><p>${esc(x.p)}</p></div>
<div class="sy-ig">${b.imgs.map(f => `<div class="sy-ph"><img src="${F(f)}" alt="" loading="lazy"></div>`).join('')}</div></section>`,
    web: (b, x) => `<section class="sy-two"><div class="sy-phone" style="--sy-ph-bg:${b.bg};--sy-ph-fg:${b.fg}"><div class="sc"><span class="island"></span><div class="sb" aria-hidden="true"><span>9:41</span><i>•••• <b></b></i></div><span class="hint"><svg viewBox="0 0 16 22" aria-hidden="true"><rect x="1" y="1" width="14" height="20" rx="7" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="8" cy="7" r="2" fill="currentColor"/></svg>${esc(x.hint)}</span><iframe data-src="${F(b.src)}" title="${esc(x.title)}" loading="lazy"></iframe></div></div>
<div><span class="lbl">${esc(x.l)}</span><h2>${esc(x.h)}</h2><p>${esc(x.p)}</p></div></section>`,
    close: (b, x) => `<section class="sy-close"><p class="sy-big rv">${x.p}</p></section>`,
  };

  const body = [...k.blocks.map(b => B[b.type](b, b.t[lang])), nextCase(ctx, nextOf(k.slug)), ending(ctx, { cls: 'afternx' })].join('\n');
  return head(ctx, { title: c.title, desc: c.desc, og: k.og, css: ['inner', 'story'] }) +
    `\n<main id="main" class="sy">\n${body}\n</main>\n` + end(ctx);
}

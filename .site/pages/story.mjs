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
  // The client's logo intro (as on their own site): two beats, the second in the accent, then the mark fills the frame.
  const intro = (it, cls = '') => `<div class="sy-intro${cls}" aria-hidden="true" style="--in-bg:${it.bg};--in-ink:${it.ink};--in-acc:${it.accent}">${svg(it.mark, '').replace(/role="img" aria-label=""/, 'aria-hidden="true"')}</div>`;
  const pic = (b, alt) => b.wide ? `<picture><source media="(min-width:701px)" srcset="${F(b.wide)}">${media(b, alt)}</picture>` : media(b, alt);
  let rails = 0;
  const railNav = id => `<div class="sy-nav">${NAV[lang].map((l, i) => `<button type="button" data-rail="${id}" data-d="${i ? 1 : -1}" aria-label="${l}">${i ? '→' : '←'}</button>`).join('')}</div>`;

  const B = {
    // The brand's own moment, full screen. With `off` it's a switch (two photos + optional sounds).
    hero: (b, x) => `<header class="sy-hero" id="top"${b.off ? ' data-on="true"' : ''}><div class="sy-hi"><img class="on" src="${F(b.img)}" alt="${esc(x.alt)}" fetchpriority="high">${b.off ? `<img class="off" src="${F(b.off)}" alt="" aria-hidden="true">` : ''}</div>${b.intro ? intro(b.intro, ' sy-hin') : ''}
<div class="sy-hx"><a class="sy-back" href="${url(lang, 'workidx')}">← ${esc(T[lang].allWork)}</a><span class="lbl">${esc(x.l)}</span><h1>${c.h1}</h1>${b.off ? `<button class="sy-sw" type="button" aria-pressed="true" data-on="${esc(x.sw[0])}" data-off="${esc(x.sw[1])}"${b.sounds ? ` data-snd-on="${F(b.sounds.on)}" data-snd-off="${F(b.sounds.off)}"` : ''}><i></i><span>${esc(x.sw[0])}</span></button>` : ''}${b.intro ? `<button class="sy-sw sy-play" type="button" data-intro><i></i><span>${esc(x.play)}</span></button>` : ''}</div></header>`,
    statement: (b, x) => `<section class="sy-st" id="case"><p class="sy-big rv">${x.p}</p>
<div class="sy-meta rv">${c.meta.map(([kk, v]) => /^sector$/i.test(kk)
      ? `<div><span>${esc(kk)}</span><a href="${url(lang, k.sec)}">${esc(sectorName(k.sec, lang))}</a></div>` : `<div><span>${esc(kk)}</span>${esc(v)}</div>`).join('')}</div></section>`,
    photo: (b, x) => `<figure class="sy-ph sy-full${b.tall ? ' tall' : ''}">${pic(b, x.alt)}${x.cap ? `<figcaption>${esc(x.cap)}</figcaption>` : ''}</figure>`,
    pair: (b, x) => `<div class="sy-pair">${b.imgs.map((f, i) => `<figure class="sy-ph">${media({ img: f }, x.alts[i])}</figure>`).join('')}</div>`,
    line: (b, x) => `<div class="sy-line"><span class="lbl">${esc(x.l)}</span><p class="rv">${esc(x.p)}</p></div>`,
    mark: (b, x) => `<section class="sy-mark dark"><span class="lbl">${esc(x.l)}</span><div class="sy-wm rv">${svg(b.logo, k.name)}</div>
<div class="sy-line flat"><span class="lbl">${esc(x.l2)}</span><p>${esc(x.p)}</p></div>
<div class="sy-tiles">${b.tiles.map(([bg, fg, f, sm], i) => `<figure style="background:${bg};color:${fg}"${sm ? ' class="sm"' : ''}>${svg(f, x.alts[i])}</figure>`).join('')}</div>
${b.film ? `<div class="sy-film"><button class="sy-stage" type="button" data-intro aria-label="${esc(x.film.replay)}"><span class="after" style="color:${b.film.after || '#fff'}">${svg(b.film.mark || b.intro.mark, '')}</span>${intro(b.intro)}<span class="rp">${esc(x.film.replay)} ↻</span></button>
<div><span class="lbl">${esc(x.film.l)}</span><h3>${esc(x.film.h)}</h3><p>${esc(x.film.p)}</p></div></div>` : ''}</section>`,
    palette: (b, x) => `<div class="sy-pal${b.mono ? ' mono' : ''}"${b.mono ? ` style="font-family:${b.mono}"` : ''} role="img" aria-label="${esc(x.alt)}">${b.colors.map(([hex, fg, flex], i) => `<div style="flex:${flex};background:${hex};color:${fg}${hex.toUpperCase() === '#FAFAF9' || b.edge === hex ? ';box-shadow:inset 0 0 0 1px var(--l1,#e6e3de)' : ''}">${esc(x.names[i][0])}<span>${esc(x.names[i][1])} · ${hex}</span></div>`).join('')}</div>`,
    rail: (b, x) => { const id = `rail${++rails}`; return `<section class="sy-rail${b.dark ? ' dark' : ''}${b.tight ? ' tight' : ''}"><div class="sy-rh"><h2>${esc(x.h)}</h2>${x.l ? `<span class="lbl">${esc(x.l)}</span>` : railNav(id)}</div>
<div class="sy-strip" id="${id}" tabindex="0" style="--r:${b.ratio || '4/5'}">${b.items.map((it, i) => `<figure><div class="sy-ph">${media(it, x.caps[i])}</div><p>${esc(x.caps[i])}</p></figure>`).join('')}</div></section>`; },
    social: (b, x) => `<section class="sy-two"><div><span class="lbl">${esc(x.l)}</span><h2>${esc(x.h)}</h2><p>${esc(x.p)}</p></div>
<div class="sy-ig">${b.imgs.map(f => `<div class="sy-ph"><img src="${F(f)}" alt="" loading="lazy"></div>`).join('')}</div></section>`,
    web: (b, x) => `<section class="sy-two"><div class="sy-phone${b.img ? ' still' : ''}" style="--sy-ph-bg:${b.bg};--sy-ph-fg:${b.fg}"><div class="sc"><span class="island"></span><div class="sb" aria-hidden="true"><span>9:41</span><i>•••• <b></b></i></div>${b.img ? `<img class="shot" src="${F(b.img)}" alt="${esc(x.title)}" loading="lazy">` : `<span class="hint"><svg viewBox="0 0 16 22" aria-hidden="true"><rect x="1" y="1" width="14" height="20" rx="7" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="8" cy="7" r="2" fill="currentColor"/></svg>${esc(x.hint)}</span><iframe data-src="${F(b.src)}" title="${esc(x.title)}" loading="lazy"></iframe>`}</div></div>
<div><span class="lbl">${esc(x.l)}</span><h2>${esc(x.h)}</h2><p>${esc(x.p)}</p></div></section>`,
    // Who the client is and what they want, in two lines.
    about: (b, x) => `<section class="sy-about"><span class="lbl">${esc(x.whoL)}</span><p class="rv">${esc(x.who)}</p><span class="lbl">${esc(x.defL)}</span><q class="rv">${esc(x.quote)}</q></section>`,
    // How it was done: numbered steps (label, title, text).
    steps: (b, x) => `<section class="sy-steps"><h2>${esc(x.h)}</h2>${x.items.map(([l, h, p]) => `<div class="sy-step rv"><span class="lbl">${esc(l)}</span><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></div>`).join('')}</section>`,
    // The client's typefaces, set in themselves (fonts from the case folder, loaded on this page only).
    type: (b, x) => `<style>${b.fonts.map(([fam, f, w, st]) => `@font-face{font-family:"${fam}";src:url(${F(f)}) format("woff2");font-weight:${w};${st ? `font-stretch:${st};` : ''}font-display:swap}`).join('')}</style>
<div class="sy-type">${b.specs.map(([sample, style], i) => `<div><span class="aa" style="${style}" aria-hidden="true">${esc(sample)}</span><b>${esc(x.items[i][0])}</b><small>${esc(x.items[i][1])}</small></div>`).join('')}</div>`,
    // A fixed grid (e.g. merchandise), every item visible at once.
    grid: (b, x) => `<section class="sy-rail"><div class="sy-rh"><h2>${esc(x.h)}</h2></div><div class="sy-grid" style="--r:${b.ratio || '4/5'}">${b.items.map((it, i) => `<figure><div class="sy-ph">${media(it, x.caps[i])}</div><p>${esc(x.caps[i])}</p></figure>`).join('')}</div></section>`,
    close: (b, x) => `<section class="sy-close"><p class="sy-big rv">${x.p}</p></section>`,
  };

  const body = [...k.blocks.map(b => B[b.type](b, b.t[lang])), nextCase(ctx, nextOf(k.slug)), ending(ctx, { cls: 'afternx' })].join('\n');
  return head(ctx, { title: c.title, desc: c.desc, og: k.og, css: ['inner', 'story'] }) +
    `\n<main id="main" class="sy">\n${body}\n</main>\n` + end(ctx);
}

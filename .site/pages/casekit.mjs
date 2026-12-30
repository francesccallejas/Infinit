// Renders a template case (.site/cases/<slug>.mjs, registered by cases.mjs) with the case-study blocks of the
// v3 template (prototype case-bunnker.html / case-relats.html, styles in inner.css). Same order as the
// identity method's step 6: hero → meta → blocks (about, pillars, videos, galleries, system…) → next case → ending.
import { esc, A, url } from '../lib.mjs';
import { T } from '../i18n.mjs';
import { nextOf } from '../data.mjs';
import { head, end, ending } from '../layout.mjs';
import { chip, caseHero, meta, about, video, nextCase, swatches } from './case.mjs';
import { asset } from '../cases.mjs';
import { sectorName } from './sectors.mjs';

const DRAG = { en: 'Drag ←→', ca: 'Arrossega ←→', es: 'Arrastra ←→' };
const darkChip = 'style="color:var(--t4);background:oklch(.16 .004 85 / .06);align-self:flex-start"';
const sh = (l, h, extra = '') => `<div class="sh"><div><span class="lbl">${esc(l)}</span><h2 class="h2" data-lines>${h}</h2></div>${extra}</div>`;

export function caseKit(ctx, k) {
  const { lang } = ctx, t = T[lang], c = k.copy[lang];
  const F = f => A(asset(k, f));
  const img = (f, alt, cls = '', extra = '') => `<div class="img${cls ? ' ' + cls : ''}"${extra}><img src="${F(f)}" alt="${esc(alt)}" loading="lazy" draggable="false"></div>`;

  const B = {
    about: b => about(b.t[lang]),
    pillars: (b, x) => `<section class="blk">${sh(x.l, esc(x.h))}
<div class="pil">${x.items.map((p, i) => `<div class="pc rv"${i ? ` style="transition-delay:${i * .06}s"` : ''}><div class="n"><span class="lbl">${esc(p[0])}</span></div><div><h3>${esc(p[1])}</h3><p>${esc(p[2])}</p></div></div>`).join('')}</div></section>`,
    videos: (b, x) => `<section class="blk"><div class="vids">
${b.items.map((v, i) => video({ file: asset(k, v.file), poster: asset(k, v.poster), label: x.labels[i], cls: v.wide ? 'wide' : '', delay: i % 2 ? '.06s' : '', sound: !!v.sound, lang })).join('\n')}
</div></section>`,
    steps: (b, x) => `<section class="blk">${x.h ? `<h2 class="sr">${esc(x.h)}</h2>` : ''}<div>${x.items.map((s, i) => `<div class="step"><div class="tx rv"><span class="lbl">${esc(s[0])}</span><h3>${s[1]}</h3><p>${esc(s[2])}</p>${s[3] ? `<span class="chip" ${darkChip}>${esc(s[3])}</span>` : ''}</div>${img(b.imgs[i], s[4] || '', 'clip')}</div>`).join('')}</div></section>`,
    full: (b, x) => `<section class="full" style="margin-top:clamp(70px,8vw,120px)"><div class="img"><img src="${F(b.img)}" alt="" loading="lazy"></div><div><span class="lbl">${esc(x.l)}</span><h2 class="h2" data-lines>${esc(x.h)}</h2><p>${esc(x.p)}</p></div></section>`,
    // Drag carousel (site.js #art): the strip is repeated three times so it loops; only the middle copy is read out.
    carousel: (b, x) => `<section class="blk">${sh(x.l, esc(x.h), `<span class="lbl" aria-hidden="true">${esc(DRAG[lang])}</span>`)}
<div class="car" id="art" data-cur="${esc(t.cDrag)}"><div class="car-t">${[0, 1, 2].map(n => b.imgs.map(f => img(f, n === 1 ? x.alt : '', '', n === 1 ? '' : ' aria-hidden="true"')).join('')).join('')}</div></div></section>`,
    masonry: (b, x) => `<section class="blk">${sh(x.l, esc(x.h))}<div class="mas">${b.imgs.map(f => img(f, x.alt, 'rv')).join('')}</div></section>`,
    grid: (b, x) => `<section class="blk">${sh(x.l, esc(x.h))}
<div class="fld">${b.imgs.map((f, i) => `<div class="rv" style="transition-delay:${(i % 4) * .05}s">${img(f, x.items[i][1])}${x.items[i][0] ? `<span class="chip">${esc(x.items[i][0])}</span>` : ''}</div>`).join('')}</div></section>`,
    image: (b, x) => `<section class="blk">${sh(x.l, esc(x.h), b.link && x.btn ? `<a class="gbtn" href="${esc(b.link)}" target="_blank" rel="noopener"><span class="roll">${esc(x.btn)}</span><span class="ar" aria-hidden="true">↗</span></a>` : '')}
${img(b.img, x.alt, 'clip', ' style="border-radius:14px;aspect-ratio:16/9"')}</section>`,
    system: (b, x) => `<section class="blk">${sh(x.l, esc(x.h))}
${swatches(b.swatches.map(([hex, fg, border], i) => [x.sw[i], hex, fg, border]), b.swatches.length === 4 ? 0 : Math.min(b.swatches.length, 8))}
${b.fonts?.length ? `<div class="tpf rv"><div><span class="lbl">${esc(x.typeL)}</span><span class="aa" aria-hidden="true"${b.fonts[0].css ? ` style="${esc(b.fonts[0].css)}"` : ''}>Aa</span></div><div><ul>${b.fonts.map((f, i) => `<li${f.css ? ` style="${esc(f.css)}"` : ''}>${esc(f.name)} <span>${esc((x.fonts || [])[i] || f.style || '')}</span></li>`).join('')}</ul></div></div>` : ''}</section>`,
    text: (b, x) => `<section class="blk g12"><div style="grid-column:1/8;display:flex;flex-direction:column;gap:18px" class="rv"><span class="lbl">${esc(x.l)}</span><h2 class="h2">${x.h}</h2><p style="font-size:17px;line-height:1.5;color:var(--t3)">${esc(x.p)}</p></div></section>`,
  };

  const chips = k.services.map(s => chip(s, lang)).join('') +
    (c.chips || []).map(x => `<span class="chip">${esc(x)}</span>`).join('') +
    (k.rec ? `<span class="chip">${esc(k.rec[lang])}</span>` : '');
  const body = [
    caseHero(ctx, { img: asset(k, k.hero), logo: asset(k, k.logo), name: k.name, h1: c.h1, chips,
      logoStyle: k.logoInvert ? ' style="filter:brightness(0) invert(1)"' : '' }),
    meta(c.meta.map(r => /^sector$/i.test(r[0]) ? [...r, [url(lang, k.sec), sectorName(k.sec, lang)]] : r)),
    ...k.blocks.map(b => B[b.type](b, b.t[lang])),
    nextCase(ctx, nextOf(k.slug)),
    ending(ctx, { cls: 'afternx' }),
  ].join('\n');

  return head(ctx, { title: c.title, desc: c.desc, og: k.og, css: ['inner'] }) +
    `\n<main id="main">\n${body}\n</main>\n` + end(ctx);
}

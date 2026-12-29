// Sector landing pages (e.g. /industrial-branding/, /automotive-branding/): one template, shared copy.
// Built from the case-page building blocks (inner.css) + the Studio contact block (studio.css).
// SHARED holds what every sector page says the same way — process labels, the timing & investment
// table, the general FAQ and the contact block — so a price change is made once. Durations, price
// ranges and process as given by Cesc Callejas (Oct 2026). Each sector module adds its own copy.
import { url, abs, esc, A } from '../lib.mjs';
import { T } from '../i18n.mjs';
import { head, end, ending } from '../layout.mjs';
import { PROOF } from '../data.mjs';
import { chip } from './case.mjs';
import { J, row, forPage } from './journal.mjs';

// Filled by sectors.mjs (the sector lists; importing it from here would be circular).
export const REG = {};

export const SHARED = {
  en: {
    allSec: 'All sectors', pzL: 'Your company’s revenue', pzSeg: ['€1–10M', '€10–50M', '€50–200M'], moreInd: 'More sectors', moreMom: 'More moments & services',
    probL: 'The problem',
    quoteL: 'In one line',
    sigL: 'Signs it’s time',
    howL: 'How we work',
    pxL: 'Timing & investment',
    pxH: 'Clear timings. Clear budgets.',
    pxCols: ['Phase', 'Duration', 'Companies €1–10M', '€10–50M', '€50–200M'],
    px: [
      ['Strategy', '2–4 weeks', 'from €4k', '€6–10k', 'from €12k'],
      ['Brand identity', 'from 2 weeks', 'from €5k', '€8–15k', 'from €18k*'],
      ['Website, SEO & GEO', '1–2 months', 'from €10k', '€15–25k', 'from €25k'],
      ['Launch plan + brand video', 'optional', 'from €7k', '€8–12k', 'from €12k'],
    ],
    pxNote: 'Guide figures, not fixed rates: we adapt to each company’s budget — tell us what you have and we’ll propose a scope that fits. *More with many assets: 3D, photography, content. Strategy and brand can be ready in little over a month.',
    expL: 'Experience across',
    faqL: 'FAQ',
    faq: [
      ['Do we have to change our name and logo?', 'Not necessarily. Often the name carries decades of trust and should stay; what changes is the positioning, the story and how the brand is applied. We recommend a full rebrand only when the strategy shows the current one is holding you back.'],
      ['How long does it take?', 'Strategy usually takes 2 weeks to a month, depending on how complex the company is. A rebrand can be done in about 2 weeks. A website takes around a month — two if it is complex or needs a back office. 3D, photography or extra content add time. We work fast: strategy and brand can be ready in little over a month.'],
      ['How much does it cost?', 'It depends on the size of the company and the scope. Companies of €1–10M: strategy from €4k, brand identity from €5k, website from €10k. Companies of €10–50M: strategy €6–10k, brand identity €8–15k, website €15–25k. Companies of €50–200M: strategy from €12k, brand identity from €18k (more with 3D, photography or content), website from €25k. A launch plan with a brand video: from €7k, €8–12k for companies of €10–50M and from €12k from €50M. These are guide figures: if your budget is different, tell us — we adapt the scope.'],
      ['What does the process look like?', 'Strategy: initial interviews, one workshop and a deliverable session. Brand: time to work, progress sessions and a final presentation. Then UX/UI, design and development, showing you the progress until the result is live. Cesc Callejas leads every project personally.'],
      ['Do you build on WordPress or Webflow?', 'No. Templates never quite fit and become expensive to change. We build custom, lightweight websites with simple maintenance — and a custom back office when you need one, which is much faster to work with.'],
      ['Do you work outside Catalonia?', 'Yes. We are based in Barcelona and work in Catalan, Spanish and English with companies across Spain and Europe, and with brands that sell worldwide.'],
    ],
    ctaH: 'Is your brand behind <b>your company?</b>',
    ctaP: 'Tell us where you are. We’ll tell you honestly whether a brand project makes sense now.',
  },
  ca: {
    allSec: 'Tots els sectors', pzL: 'Facturació de la vostra empresa', pzSeg: ['1–10 M€', '10–50 M€', '50–200 M€'], moreInd: 'Més sectors', moreMom: 'Més moments i serveis',
    probL: 'El problema',
    quoteL: 'En una frase',
    sigL: 'Senyals',
    howL: 'Com treballem',
    pxL: 'Terminis i inversió',
    pxH: 'Terminis clars. Pressupostos clars.',
    pxCols: ['Fase', 'Durada', 'Empreses d’1 a 10 M€', 'De 10 a 50 M€', 'De 50 a 200 M€'],
    px: [
      ['Estratègia', '2–4 setmanes', 'des de 4 k€', '6–10 k€', 'des de 12 k€'],
      ['Identitat de marca', 'des de 2 setmanes', 'des de 5 k€', '8–15 k€', 'des de 18 k€*'],
      ['Web, SEO i GEO', '1–2 mesos', 'des de 10 k€', '15–25 k€', 'des de 25 k€'],
      ['Pla de llançament + vídeo de marca', 'opcional', 'des de 7 k€', '8–12 k€', 'des de 12 k€'],
    ],
    pxNote: 'Xifres orientatives, no tarifes tancades: ens adaptem al pressupost de cada empresa — expliqueu-nos de què disposeu i us proposarem un abast que hi encaixi. *Més si hi ha molts recursos: 3D, fotografia, contingut. Estratègia i marca poden estar llestes en poc més d’un mes.',
    expL: 'Experiència a',
    faqL: 'Preguntes freqüents',
    faq: [
      ['Hem de canviar el nom i el logo?', 'No necessàriament. Sovint el nom porta dècades de confiança i s’ha de mantenir; el que canvia és el posicionament, el relat i com s’aplica la marca. Només recomanem un rebranding complet quan l’estratègia demostra que l’actual us frena.'],
      ['Quant dura?', 'L’estratègia sol durar de 15 dies a un mes, segons la complexitat de l’empresa. Un rebranding es pot fer en unes 2 setmanes. Una web, un mes de feina — dos si és complexa o té backoffice. El 3D, la fotografia o més contingut allarguen el termini. Som àgils: estratègia i marca poden estar llestes en poc més d’un mes.'],
      ['Quant costa?', 'Depèn de la mida de l’empresa i de l’abast. Empreses d’1 a 10 M€: estratègia des de 4 k€, identitat de marca des de 5 k€, web des de 10 k€. Empreses de 10 a 50 M€: estratègia 6–10 k€, identitat de marca 8–15 k€, web 15–25 k€. Empreses de 50 a 200 M€: estratègia des de 12 k€, identitat de marca des de 18 k€ (més amb 3D, fotografia o contingut), web des de 25 k€. Un pla de llançament amb vídeo de marca: des de 7 k€; 8–12 k€ per a empreses de 10 a 50 M€ i des de 12 k€ a partir de 50 M€. Són xifres orientatives: si el vostre pressupost és un altre, digueu-nos-ho — adaptem l’abast.'],
      ['Com és el procés?', 'Estratègia: entrevistes inicials, un workshop i una sessió d’entrega. Marca: temps de feina, sessions per veure l’avenç i una presentació final. Després, UX/UI, disseny i programació, ensenyant-vos el progrés fins tenir el resultat. En Cesc Callejas lidera personalment cada projecte.'],
      ['Feu webs amb WordPress o Webflow?', 'No. Les plantilles mai s’acaben d’ajustar i costa molt tocar-les. Fem webs a mida, lleugeres i amb un manteniment senzill — i, si cal, un backoffice a mida, molt més ràpid de fer servir.'],
      ['Treballeu fora de Catalunya?', 'Sí. Som a Barcelona i treballem en català, castellà i anglès amb empreses de tot l’Estat i d’Europa, i amb marques que venen arreu del món.'],
    ],
    ctaH: 'La vostra marca va per darrere <b>de l’empresa?</b>',
    ctaP: 'Expliqueu-nos on sou. Us direm amb sinceritat si ara té sentit un projecte de marca.',
  },
  es: {
    allSec: 'Todos los sectores', pzL: 'Facturación de vuestra empresa', pzSeg: ['1–10 M€', '10–50 M€', '50–200 M€'], moreInd: 'Más sectores', moreMom: 'Más momentos y servicios',
    probL: 'El problema',
    quoteL: 'En una frase',
    sigL: 'Señales',
    howL: 'Cómo trabajamos',
    pxL: 'Plazos e inversión',
    pxH: 'Plazos claros. Presupuestos claros.',
    pxCols: ['Fase', 'Duración', 'Empresas de 1 a 10 M€', 'De 10 a 50 M€', 'De 50 a 200 M€'],
    px: [
      ['Estrategia', '2–4 semanas', 'desde 4 k€', '6–10 k€', 'desde 12 k€'],
      ['Identidad de marca', 'desde 2 semanas', 'desde 5 k€', '8–15 k€', 'desde 18 k€*'],
      ['Web, SEO y GEO', '1–2 meses', 'desde 10 k€', '15–25 k€', 'desde 25 k€'],
      ['Plan de lanzamiento + vídeo de marca', 'opcional', 'desde 7 k€', '8–12 k€', 'desde 12 k€'],
    ],
    pxNote: 'Cifras orientativas, no tarifas cerradas: nos adaptamos al presupuesto de cada empresa — contadnos de qué disponéis y os propondremos un alcance que encaje. *Más si hay muchos recursos: 3D, fotografía, contenido. Estrategia y marca pueden estar listas en poco más de un mes.',
    expL: 'Experiencia en',
    faqL: 'Preguntas frecuentes',
    faq: [
      ['¿Tenemos que cambiar el nombre y el logo?', 'No necesariamente. A menudo el nombre acumula décadas de confianza y hay que mantenerlo; lo que cambia es el posicionamiento, el relato y cómo se aplica la marca. Solo recomendamos un rebranding completo cuando la estrategia demuestra que el actual os frena.'],
      ['¿Cuánto dura?', 'La estrategia suele durar de 15 días a un mes, según la complejidad de la empresa. Un rebranding se puede hacer en unas 2 semanas. Una web, un mes de trabajo — dos si es compleja o tiene backoffice. El 3D, la fotografía o más contenido alargan el plazo. Somos ágiles: estrategia y marca pueden estar listas en poco más de un mes.'],
      ['¿Cuánto cuesta?', 'Depende del tamaño de la empresa y del alcance. Empresas de 1 a 10 M€: estrategia desde 4 k€, identidad de marca desde 5 k€, web desde 10 k€. Empresas de 10 a 50 M€: estrategia 6–10 k€, identidad de marca 8–15 k€, web 15–25 k€. Empresas de 50 a 200 M€: estrategia desde 12 k€, identidad de marca desde 18 k€ (más con 3D, fotografía o contenido), web desde 25 k€. Un plan de lanzamiento con vídeo de marca: desde 7 k€; 8–12 k€ para empresas de 10 a 50 M€ y desde 12 k€ a partir de 50 M€. Son cifras orientativas: si vuestro presupuesto es otro, decídnoslo — adaptamos el alcance.'],
      ['¿Cómo es el proceso?', 'Estrategia: entrevistas iniciales, un workshop y una sesión de entrega. Marca: tiempo de trabajo, sesiones para ver el avance y una presentación final. Después, UX/UI, diseño y programación, enseñándoos el progreso hasta tener el resultado. Cesc Callejas lidera personalmente cada proyecto.'],
      ['¿Hacéis webs con WordPress o Webflow?', 'No. Las plantillas nunca acaban de ajustarse y cuesta mucho tocarlas. Hacemos webs a medida, ligeras y con un mantenimiento sencillo — y, si hace falta, un backoffice a medida, mucho más rápido de usar.'],
      ['¿Trabajáis fuera de Cataluña?', 'Sí. Estamos en Barcelona y trabajamos en catalán, castellano e inglés con empresas de toda España y Europa, y con marcas que venden en todo el mundo.'],
    ],
    ctaH: '¿Vuestra marca va por detrás <b>de la empresa?</b>',
    ctaP: 'Contadnos dónde estáis. Os diremos con sinceridad si ahora tiene sentido un proyecto de marca.',
  },
};

// def: { C: sector copy per language, hero: image path, og, proof?: { img, case: page key, name }, prices?: false, sharedFaq?: [indices] }
export function sectorPage(ctx, def) {
  const { lang, page } = ctx, t = T[lang], own = def.C[lang];
  // Sector copy overrides the shared copy; sector-specific questions go before the shared FAQ.
  // def.prices === false hides the price table (and the shared cost/duration answers) on pages whose
  // prices aren't published (e.g. GEO, fractional CMO). def.sharedFaq picks shared questions by index.
  const keep = def.sharedFaq || (def.prices === false ? [3, 4, 5] : null);
  const shared = keep ? keep.map(i => SHARED[lang].faq[i]) : SHARED[lang].faq;
  // A sector without a case of its own shows a template case of that sector (cases.mjs), with that case's copy.
  const proofDef = def.proof || PROOF[page];
  const c = { ...SHARED[lang], ...own, ...(def.proof ? {} : PROOF[page]?.C[lang]), faq: [...(own.faq || []), ...shared] };

  const hero = `<section class="ch dark" id="top"><div class="ch-bg${def.dim ? ' dim' : ''}"><div class="img"><img src="${A(def.hero)}" alt="" fetchpriority="high"></div></div>
<div class="ch-t"><a class="gbtn" href="${url(lang, 'sectors')}"><span class="ar bk" aria-hidden="true">←</span><span class="roll">${esc(c.allSec)}</span></a><span class="lbl">${esc(c.lbl)}</span></div>
<div class="ch-m"><h1 class="hin">${c.h1}</h1></div>
<div class="ch-b"><div class="chips">${chip('strategy', lang)}${chip('brand', lang)}${chip('digital', lang)}</div><a class="scd" href="#sector">${esc(t.scroll)}<i></i></a></div>
</section>`;

  const meta = `<section class="meta" id="sector">${c.meta.map(([k, v]) => `<div><span class="lbl">${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</section>`;

  const problem = `<section class="blk g12 ab"><div class="who rv"><span class="lbl">${esc(c.probL)}</span><p>${esc(c.prob)}</p></div>
<div class="q"><span class="lbl">${esc(c.quoteL)}</span><blockquote class="em" data-lines>${c.quote}</blockquote></div></section>`;

  const signs = `<section class="blk"><div class="sh"><div><span class="lbl">${esc(c.sigL)}</span><h2 class="h2" data-lines>${esc(c.sigH)}</h2></div></div>
<div class="pil">${c.sig.map((s, i) => `<div class="pc rv"${i ? ` style="transition-delay:${i * .06}s"` : ''}><div class="n"><span class="lbl">${esc(s[0])}</span></div><div><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p></div></div>`).join('')}</div></section>`;

  const how = `<section class="blk"><div class="sh"><div><span class="lbl">${esc(c.howL)}</span><h2 class="h2" data-lines>${esc(c.howH)}</h2></div></div>
<ol class="proc">${c.how.map((s, i) => `<li class="rv"${i ? ` style="transition-delay:${(i * .05).toFixed(2)}s"` : ''}><span class="lbl">0${i + 1}</span><h3>${esc(s[0])}</h3><span class="d">${esc(s[1])}</span><p>${esc(s[2])}</p></li>`).join('')}</ol></section>`;

  // Timing & investment: the segmented control highlights one revenue column (site.js); without JS the first stays highlighted.
  const prices = `<section class="blk" id="pricing"><div class="sh"><div><span class="lbl">${esc(c.pxL)}</span><h2 class="h2" data-lines>${esc(c.pxH)}</h2></div></div>
<div class="pz-h"><span class="lbl">${esc(c.pzL)}</span><div class="seg" data-pz role="group" aria-label="${esc(c.pzL)}"><i></i>${c.pzSeg.map((x, i) => `<button type="button" data-c="${i + 1}"${i ? ' aria-pressed="false"' : ' class="on" aria-pressed="true"'}>${esc(x)}</button>`).join('')}</div></div>
<div class="ptw"><table class="pt" data-col="1"><thead><tr>${c.pxCols.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
<tbody>${c.px.map(r => `<tr>${r.map(v => `<td>${esc(v).replace(/(\d) (k€)/g, '$1\u00a0$2')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
<p class="pz-n">${esc(c.pxNote)}</p></section>`;

  const proof = proofDef ? `<section class="full" style="margin-top:clamp(90px,11vw,170px)"><div class="img"><img src="${A(proofDef.img)}" alt="${esc(c.caseL)}" loading="lazy"></div><div><span class="lbl">${esc(c.caseL)}</span><h2 class="h2" data-lines>${esc(c.caseH)}</h2><p>${esc(c.caseP)}</p>
<a class="gbtn" href="${url(lang, proofDef.case)}" style="align-self:flex-start"><span class="roll">${esc(c.caseBtn)}</span><span class="ar" aria-hidden="true">↗</span></a></div></section>` : '';
  const exp = `<section class="blk"><span class="lbl">${esc(c.expL)}</span><p class="xa">${esc(c.exp)}</p></section>`;

  const faq = `<section class="blk faq"><div class="faq-h"><span class="lbl">${esc(c.faqL)}</span><h2 class="h2" data-lines>${esc(c.faqH)}</h2></div>
<div>${c.faq.map(([q, a], i) => `<details class="qa"${i ? '' : ' open'}><summary>${esc(q)}<i aria-hidden="true"></i></summary><p>${esc(a)}</p></details>`).join('')}</div></section>`;

  const j = J[lang];
  const journal = `<section class="blk"><div class="sh"><div><span class="lbl">${esc(j.fromL)}</span><h2 class="h2 em">${j.fromH}</h2></div><a class="gbtn" href="${url(lang, 'journal')}" style="background:oklch(.16 .004 85 / .06)"><span class="roll">${esc(j.all)}</span><span class="ar" aria-hidden="true">↗</span></a></div>
<ul class="jl sm">${forPage(page, lang).map(a => row(a, lang)).join('')}</ul></section>`;

  const isInd = REG.industries.includes(page), group = isInd ? REG.industries : REG.moments;
  const more = `<section class="blk"><span class="lbl">${esc(isInd ? c.moreInd : c.moreMom)}</span><div class="tgs" style="margin-top:16px">${group.filter(k => k !== page).map(k => `<a class="tg" href="${url(lang, k)}">${esc(REG.sectorName(k, lang))}</a>`).join('')}<a class="tg" href="${url(lang, 'sectors')}">${esc(t.ftAll)}</a></div></section>`;

  const ld = { name: c.lbl, serviceType: 'Branding', audience: c.meta[0][1] + ' · ' + c.meta[1][1] + ' · ' + c.meta[3][1], faq: c.faq, // the visible questions (sector-specific + shared), same as the page
    ...(proofDef ? { caseName: proofDef.name, caseUrl: abs(lang, proofDef.case) } : {}) };
  return head(ctx, { title: c.title, desc: c.desc, og: def.og, css: ['inner', 'seo'], ld }) +
    `\n<main id="main">\n${[hero, meta, problem, signs, how, def.prices === false ? '' : prices, proof, exp, faq, journal, more, ending(ctx)].filter(Boolean).join('\n')}\n</main>\n` + end(ctx);
}

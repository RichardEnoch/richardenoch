// Mary Kids Hub headline lettering, ported from the Mary Kids Hub project (src/lib/lettering.js).
// Each word is one SVG with three layers (ink edge, white outline, colour fill) so outlines never
// cut into the neighbouring letter. Every letter sits in a <g class="la"> so it can be animated alone.
import G from '../data/mkh-glyphs.json';

const CAP = 375; // cap height in glyph units; 1em of the lettering equals this
const XH = 300; // x-height, used to hang descenders below the baseline
const PAD = 40; // room for the outline strokes
const BASE = PAD + 415;
const H = BASE + 95 + PAD;
const TRACK = 8;
const WORD_OVERLAP = 0.18; // the negative side margins on each word, in em
const WORD_GAP = 0.36; // the gap between words, in em

const drop = (c, g) => ('gpqyj'.includes(c) ? g[1] - XH : c === 'Q' ? 38 : c === 'J' ? 28 : 0);

// Returns { html, fit, fitOne }. `fit` is the width in em of the widest line when the text is set
// on two lines at most, so CSS can size the lettering to never run to a third line. `fitOne` is
// the width of the whole text on a single line.
export function letter(text, { fills = [] } = {}) {
  let n = 0;
  let html = '';
  const widths = [];
  String(text).split(/\s+/).filter(Boolean).forEach((word, wi) => {
    let x = 0;
    const items = [];
    for (const c of word) {
      let g = G[c];
      let sc = 1;
      let y;
      if (c === "'" || c === '’') {
        // the alphabet has no apostrophe, so a small raised full stop stands in
        g = G['.'];
        sc = 0.62;
        y = BASE - CAP + 6;
      } else if (!g) continue;
      else y = BASE - g[1] + drop(c, g);
      const i = n++;
      items.push({ g, x, y: y + (((i * 53) % 5) - 2) * 3, sc, rot: (((i * 37) % 7) - 3) * 0.9, i });
      x += g[0] * sc + TRACK;
    }
    if (!items.length) return;
    const W = x - TRACK;
    const em = (W + 2 * PAD) / CAP;
    widths.push(em - WORD_OVERLAP);
    const layers = ['k', 'w', 'f']
      .map((layer) => {
        const style = layer === 'f' && fills.length ? ` style="--lf:${fills[wi % fills.length]}"` : '';
        const shift = layer === 'k' ? ' transform="translate(0 10)"' : '';
        const letters = items
          .map((it) => {
            const cx = ((it.g[0] * it.sc) / 2).toFixed(0);
            const cy = ((it.g[1] * it.sc) / 2).toFixed(0);
            const paths = it.g[2].map((p) => `<path d="${p[0]}"${p[1] && layer === 'f' ? ' fill-rule="evenodd"' : ''}/>`).join('');
            return `<g transform="translate(${it.x.toFixed(1)} ${it.y.toFixed(1)}) rotate(${it.rot.toFixed(1)} ${cx} ${cy}) scale(${it.sc})"><g class="la" data-i="${it.i}">${paths}</g></g>`;
          })
          .join('');
        return `<g class="${layer}"${shift}${style}>${letters}</g>`;
      })
      .join('');
    html += `<svg viewBox="${-PAD} 0 ${W + 2 * PAD} ${H}" style="width:${em.toFixed(3)}em" focusable="false">${layers}</svg>`;
  });

  const line = (a, b) => widths.slice(a, b).reduce((s, w) => s + w, 0) + WORD_GAP * Math.max(0, b - a - 1);
  const one = line(0, widths.length);
  let two = one;
  for (let k = 1; k < widths.length; k++) two = Math.min(two, Math.max(line(0, k), line(k, widths.length)));
  const slack = (w) => +(w * 1.03 + 0.2).toFixed(2);
  return { html, fit: slack(two), fitOne: slack(one) };
}

export const renderLettering = (text, opts) => letter(text, opts).html;

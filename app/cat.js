// The kitchen cat: an original character (round ginger cat in a green spotted headscarf).
// Poses: wave, cook, worried, cheer, sleep. Decorative: always paired with text.

export const INK = "#4a3b32";
const FUR = "#efa45f";
const FUR_DARK = "#c9783b";
const CREAM = "#fff4e2";
const SCARF = "#6f9a5b";
const st = (w = 3) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

// Hand-drawn wobble, defined once per document (and inside standalone images).
export const WOBBLE_DEFS = `<filter id="wobble" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/>
  <feDisplacementMap in="SourceGraphic" scale="2.6"/></filter>`;

const EYES = {
  open: `<ellipse cx="47" cy="52" rx="3.6" ry="4.4" fill="${INK}"/><ellipse cx="73" cy="52" rx="3.6" ry="4.4" fill="${INK}"/>
         <circle cx="48.3" cy="50.4" r="1.3" fill="#fff"/><circle cx="74.3" cy="50.4" r="1.3" fill="#fff"/>`,
  down: `<path d="M43 53 q4 3 8 0 M69 53 q4 3 8 0" fill="none" ${st(3)}/>`,
  happy: `<path d="M43 54 q4 -6 8 0 M69 54 q4 -6 8 0" fill="none" ${st(3)}/>`,
  sleep: `<path d="M43 53 q4 3 8 0 M69 53 q4 3 8 0" fill="none" ${st(2.5)}/>`,
  worried: `<ellipse cx="47" cy="53" rx="3.2" ry="4" fill="${INK}"/><ellipse cx="73" cy="53" rx="3.2" ry="4" fill="${INK}"/>
            <path d="M41 46 l9 -4 M79 46 l-9 -4" ${st(2.5)}/>`,
};

const MOUTH = {
  smile: `<path d="M54 62 q3 3 6 0 q3 3 6 0" fill="none" ${st(2.5)}/>`,
  open: `<path d="M54 61 q6 9 12 0 z" fill="#d9706b" ${st(2.5)}/>`,
  o: `<ellipse cx="60" cy="64" rx="2.6" ry="3.2" fill="#d9706b" ${st(2)}/>`,
  sleep: `<path d="M56 63 q4 2 8 0" fill="none" ${st(2.5)}/>`,
  kiss: `<path d="M58.5 61.5 q4 1.5 0 3.5 q4 1.5 0 3.5" fill="none" ${st(2.2)}/>`,
};

// Arms and props drawn over the body.
const ARMS = {
  wave: `<path d="M90 82 q14 -10 16 -30" fill="none" ${st(9)} stroke="${INK}"/>
         <path d="M90 82 q14 -10 16 -30" fill="none" stroke="${FUR}" stroke-width="5" stroke-linecap="round"/>
         <circle cx="106" cy="50" r="6" fill="${FUR}" ${st(2.5)}/>
         <path d="M100 36 q4 -4 8 0 M110 38 q4 -2 6 2" fill="none" ${st(2)} opacity=".6"/>
         <ellipse cx="42" cy="96" rx="8" ry="6" fill="${FUR}" ${st(2.5)}/>`,
  cook: `<path d="M74 92 L104 52" ${st(4)}/><ellipse cx="106" cy="48" rx="8" ry="5" transform="rotate(-50 106 48)" fill="#d7c3a4" ${st(2.5)}/>
         <ellipse cx="78" cy="92" rx="8" ry="6" fill="${FUR}" ${st(2.5)}/>
         <ellipse cx="44" cy="94" rx="8" ry="6" fill="${FUR}" ${st(2.5)}/>`,
  worried: `<ellipse cx="50" cy="90" rx="8" ry="6" fill="${FUR}" ${st(2.5)}/><ellipse cx="70" cy="90" rx="8" ry="6" fill="${FUR}" ${st(2.5)}/>
            <path d="M88 40 q4 6 0 9 q-4 -3 0 -9 z" fill="#9fd0f0" ${st(2)}/>`,
  cheer: `<path d="M30 82 q-14 -12 -14 -32 M90 82 q14 -12 14 -32" fill="none" ${st(9)}/>
          <path d="M30 82 q-14 -12 -14 -32 M90 82 q14 -12 14 -32" fill="none" stroke="${FUR}" stroke-width="5" stroke-linecap="round"/>
          <circle cx="16" cy="48" r="6" fill="${FUR}" ${st(2.5)}/><circle cx="104" cy="48" r="6" fill="${FUR}" ${st(2.5)}/>
          <path d="M10 30 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 z" fill="#f5c842" ${st(1.5)}/>
          <path d="M106 26 l1.5 -4 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 z" fill="#f5c842" ${st(1.5)}/>`,
  sleep: `<ellipse cx="50" cy="96" rx="8" ry="5" fill="${FUR}" ${st(2.5)}/><ellipse cx="70" cy="96" rx="8" ry="5" fill="${FUR}" ${st(2.5)}/>
          <text x="92" y="34" font-family="Patrick Hand, cursive" font-size="16" fill="${INK}">z</text>
          <text x="102" y="22" font-family="Patrick Hand, cursive" font-size="12" fill="${INK}">z</text>`,
};

// Chef's kiss: paw to lips, a heart floats away, then purr lines (animated in CSS).
ARMS.kiss = `<g class="kiss-paw"><path d="M90 84 q2 -16 -16 -20" fill="none" ${st(9)}/>
    <path d="M90 84 q2 -16 -16 -20" fill="none" stroke="${FUR}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="71" cy="64" r="6" fill="${FUR}" ${st(2.5)}/></g>
  <ellipse cx="42" cy="96" rx="8" ry="6" fill="${FUR}" ${st(2.5)}/>
  <path class="kiss-heart" d="M96 38 c-4 -6 -12 -2 -8 5 l8 7 l8 -7 c4 -7 -4 -11 -8 -5 z" fill="#e5737f" ${st(2)}/>
  <g class="purr-lines" fill="none" ${st(2)} opacity=".7"><path d="M8 72 q4 -4 0 -8 q-4 -4 0 -8"/><path d="M16 96 q4 -4 0 -8"/><path d="M112 96 q4 -4 0 -8"/></g>`;

const FACE = {
  kiss: ["happy", "kiss"],
  wave: ["open", "smile"],
  cook: ["down", "smile"],
  worried: ["worried", "o"],
  cheer: ["happy", "open"],
  sleep: ["sleep", "sleep"],
};

function catBody(pose) {
  const [eyes, mouth] = FACE[pose] || FACE.wave;
  return `
  <g filter="url(#wobble)">
    <path d="M94 104 q22 -2 18 -22 q-2 -8 -8 -6" fill="none" ${st(9)}/>
    <path d="M94 104 q22 -2 18 -22 q-2 -8 -8 -6" fill="none" stroke="${FUR}" stroke-width="5" stroke-linecap="round"/>
    <path d="M26 112 q-6 -40 34 -42 q40 2 34 42 z" fill="${FUR}" ${st()}/>
    <path d="M42 112 q-2 -26 18 -28 q20 2 18 28 z" fill="${CREAM}"/>
    <path d="M30 34 l4 -22 l16 14 z M90 34 l-4 -22 l-16 14 z" fill="${FUR}" ${st()}/>
    <path d="M35 28 l1.5 -10 l7 6 z M85 28 l-1.5 -10 l-7 6 z" fill="#f2b5b0"/>
    <ellipse cx="60" cy="52" rx="34" ry="27" fill="${FUR}" ${st()}/>
    <path d="M28 36 q32 -22 64 0 q-4 -16 -32 -16 q-28 0 -32 16 z" fill="${SCARF}" ${st(2.5)}/>
    <circle cx="44" cy="30" r="1.8" fill="#fff"/><circle cx="60" cy="25" r="1.8" fill="#fff"/><circle cx="76" cy="30" r="1.8" fill="#fff"/>
    <path d="M90 34 q10 -6 12 2 q-6 6 -12 -2 z M90 34 q6 8 0 12" fill="${SCARF}" ${st(2.5)}/>
    <path d="M54 38 l2 5 M60 37 v5 M66 38 l-2 5" stroke="${FUR_DARK}" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="60" cy="61" rx="11" ry="7.5" fill="${CREAM}"/>
    <ellipse cx="40" cy="60" rx="5" ry="3" fill="#f2a39b" opacity=".7"/><ellipse cx="80" cy="60" rx="5" ry="3" fill="#f2a39b" opacity=".7"/>
    ${EYES[eyes]}
    <path d="M57.5 58 h5 l-2.5 3 z" fill="#d9706b" ${st(1.5)}/>
    ${MOUTH[mouth]}
    <path d="M30 58 h-10 M31 63 l-9 3 M90 58 h10 M89 63 l9 3" ${st(1.8)} opacity=".7"/>
    ${ARMS[pose] || ARMS.wave}
  </g>`;
}

export function cat(pose = "wave", cls = "cat") {
  return `<svg class="${cls}" viewBox="0 0 120 118" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${catBody(pose)}</svg>`;
}

export function catDataUrl(pose = "cheer") {
  const svg = `<svg viewBox="0 0 120 118" width="480" height="472" xmlns="http://www.w3.org/2000/svg"><defs>${WOBBLE_DEFS}</defs>${catBody(pose)}</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

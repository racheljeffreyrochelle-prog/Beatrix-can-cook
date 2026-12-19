import { WOBBLE_DEFS } from "./cat.js";

// Original hand-drawn-style illustrations, one per dish. Decorative: always paired with a text title.
const INK = "#4a3b32";
const st = (w = 3) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const s = st();

const steam = (x) => `
  <path d="M${x} 22 q-5 -6 0 -12 q5 -6 0 -12" fill="none" ${s} opacity=".55"/>`;

const ART = {
  "mug-cake": `
    ${steam(52)}${steam(66)}
    <path d="M34 40 h52 l-4 48 q-1 6 -7 6 h-30 q-6 0 -7 -6 z" fill="#f3d9c2" ${s}/>
    <path d="M86 50 q16 0 14 14 q-2 12 -16 10" fill="none" ${s}/>
    <path d="M33 41 q8 -14 27 -14 q19 0 27 14 z" fill="#7a4a35" ${s}/>
    <circle cx="50" cy="35" r="2" fill="#3a241a"/><circle cx="64" cy="32" r="2" fill="#3a241a"/><circle cx="72" cy="37" r="2" fill="#3a241a"/>
    <path d="M44 62 q4 -3 8 0 M64 62 q4 -3 8 0" fill="none" ${s} opacity=".5"/>`,
  mochi: `
    <ellipse cx="60" cy="88" rx="48" ry="7" fill="#e9dccb" ${s}/>
    <path d="M18 84 q-2 -26 20 -26 q22 0 20 26 z" fill="#fbe3e6" ${s}/>
    <path d="M62 84 q-2 -26 20 -26 q22 0 20 26 z" fill="#ffffff" ${s}/>
    <path d="M38 84 q-2 -34 22 -34 q24 0 22 34 z" fill="#f7c6cd" ${s}/>
    <path d="M56 50 q4 -8 10 -6 q-2 6 -10 6 z" fill="#7fae6a" ${s}/>
    <circle cx="52" cy="70" r="1.8" fill="${INK}"/><circle cx="68" cy="70" r="1.8" fill="${INK}"/>
    <path d="M57 75 q3 3 6 0" fill="none" ${s}/>`,
  "miso-soup": `
    ${steam(48)}${steam(62)}${steam(76)}
    <path d="M16 46 h88 q-2 40 -44 42 q-42 -2 -44 -42 z" fill="#b5543c" ${s}/>
    <ellipse cx="60" cy="46" rx="44" ry="10" fill="#e6c17a" ${s}/>
    <rect x="40" y="41" width="8" height="8" rx="1.5" fill="#fffaf0" ${st(2)}/>
    <rect x="64" y="43" width="8" height="8" rx="1.5" fill="#fffaf0" ${st(2)}/>
    <path d="M52 47 q4 -4 8 0 M76 44 q4 -4 8 0" fill="none" stroke="#5c8a4a" stroke-width="3" stroke-linecap="round"/>
    <path d="M46 92 h28" ${s}/>
    <path d="M30 62 q10 4 20 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>`,
  "ramen-eggs": `
    <ellipse cx="60" cy="86" rx="50" ry="8" fill="#e9dccb" ${s}/>
    <ellipse cx="38" cy="60" rx="22" ry="26" fill="#c98b4e" ${s}/>
    <ellipse cx="38" cy="60" rx="16" ry="20" fill="#fffaf0"/>
    <circle cx="38" cy="62" r="11" fill="#f0a020" ${st(2.5)}/>
    <ellipse cx="82" cy="60" rx="22" ry="26" fill="#c98b4e" ${s}/>
    <ellipse cx="82" cy="60" rx="16" ry="20" fill="#fffaf0"/>
    <circle cx="82" cy="62" r="11" fill="#f0a020" ${st(2.5)}/>
    <circle cx="35" cy="59" r="3" fill="#ffd27a"/><circle cx="79" cy="59" r="3" fill="#ffd27a"/>`,
  "miso-ramen": `
    ${steam(44)}${steam(60)}${steam(76)}
    <path d="M88 4 L64 40 M100 8 L72 42" ${s}/>
    <path d="M10 44 h100 q-2 44 -50 46 q-48 -2 -50 -46 z" fill="#2f5d7c" ${s}/>
    <path d="M22 60 q10 -4 18 0 q10 4 18 0 q10 -4 18 0 q10 4 18 0" fill="none" stroke="#e7f0f5" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="60" cy="44" rx="50" ry="11" fill="#d9a85c" ${s}/>
    <path d="M24 44 q6 -4 12 0 q6 4 12 0 M60 47 q6 -4 12 0 q6 4 12 0" fill="none" stroke="#f6e3a8" stroke-width="3" stroke-linecap="round"/>
    <rect x="80" y="30" width="12" height="16" rx="1" fill="#2d3b2a" ${st(2)}/>
    <ellipse cx="48" cy="42" rx="9" ry="7" fill="#fffaf0" ${st(2)}/>
    <circle cx="48" cy="42" r="4" fill="#f0a020"/>
    <circle cx="66" cy="40" r="2" fill="#f5c842"/><circle cx="70" cy="44" r="2" fill="#f5c842"/><circle cx="63" cy="45" r="2" fill="#f5c842"/>
    <path d="M30 40 l3 3 M36 38 l2 4" stroke="#5c8a4a" stroke-width="3" stroke-linecap="round"/>`,
};

export function dishArt(id) {
  return `<svg viewBox="0 -6 120 106" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><g filter="url(#wobble)">${ART[id] || ""}</g></svg>`;
}

export function dishArtDataUrl(id) {
  const svg = dishArt(id).replace('aria-hidden="true" focusable="false">', `width="480" height="424"><defs>${WOBBLE_DEFS}</defs>`);
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

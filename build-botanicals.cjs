// Original vector artwork. Deterministic engraving marks keep exports reproducible.
const fs = require("fs");
let state = 128;
const random = () => {
  state = (state * 1664525 + 1013904223) >>> 0;
  return state / 4294967296;
};
const n = (value) => value.toFixed(2);
const petal =
  "M0 4 C-13-8-37-13-41-37 C-44-55-34-72-21-72 C-14-88 4-86 13-76 C30-82 44-65 39-49 C49-30 29-13 0 4Z";
const veins = Array.from({ length: 12 }, (_, i) => {
  const x = (i - 5.5) * 4.4;
  return `<path d="M${n(x * 0.12)} -5 Q${n(x * 0.65)} -29 ${n(x)} ${n(-54 - random() * 17)}"/>`;
}).join("");
const flecks = Array.from({ length: 95 }, () => {
  const x = (random() - 0.5) * 64,
    y = -12 - random() * 64;
  return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(0.3 + random() * 1.1)}" ry="${n(0.5 + random() * 1.7)}" transform="rotate(${n(random() * 160)} ${n(x)} ${n(y)})"/>`;
}).join("");
const petals = Array.from(
  { length: 7 },
  (_, i) =>
    `<use href="#petal" transform="rotate(${(i * 360) / 7}) scale(${n(0.92 + random() * 0.16)} ${n(0.93 + random() * 0.12)})"/>`,
).join("");
const stamens = Array.from({ length: 34 }, (_, i) => {
  const a = (i * Math.PI * 2) / 34,
    x = Math.cos(a),
    y = Math.sin(a),
    r = 21 + random() * 8;
  return `<path d="M${n(x * 10)} ${n(y * 10)} Q${n(x * r * 0.8 - y * 2)} ${n(y * r * 0.8 + x * 2)} ${n(x * r)} ${n(y * r)}"/><ellipse cx="${n(x * r)}" cy="${n(y * r)}" rx="1.7" ry="2.7" transform="rotate(${n((i * 360) / 34)} ${n(x * r)} ${n(y * r)})"/>`;
}).join("");
const seeds = Array.from({ length: 80 }, (_, i) => {
  const a = i * 2.39996,
    r = 1.65 * Math.sqrt(i);
  return `<circle cx="${n(Math.cos(a) * r)}" cy="${n(Math.sin(a) * r)}" r="${n(0.5 + random() * 0.6)}"/>`;
}).join("");
const leafVeins = Array.from({ length: 10 }, (_, i) => {
  const y = -8 - i * 5;
  return `<path d="M0 ${y} Q-7 ${y - 8} ${-13 + Math.abs(i - 4) * 1.9} ${y - 13} M0 ${y} Q7 ${y - 8} ${13 - Math.abs(i - 4) * 1.9} ${y - 13}"/>`;
}).join("");
const defs = `<defs>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe17b"/><stop offset=".58" stop-color="#f4cd42"/><stop offset="1" stop-color="#bd921b"/></linearGradient>
<clipPath id="petal-clip"><path d="${petal}"/></clipPath>
<g id="petal"><path d="${petal}" fill="url(#gold)" stroke="#e0b739" stroke-width=".5"/><g clip-path="url(#petal-clip)"><g fill="none" stroke="#483811" stroke-width=".65" opacity=".48">${veins}</g><g fill="#1a170d" opacity=".5">${flecks}</g><path d="M-30-55Q-19-66-13-66M9-68Q22-73 28-61" fill="none" stroke="#fff1a1" stroke-width=".9" opacity=".6"/></g></g>
<g id="flower">${petals}<circle r="21" fill="#655018"/><g fill="#221e0f" stroke="#201b0c" stroke-width=".8">${stamens}</g><circle r="16" fill="#16150c"/><g fill="#e9be38">${seeds}</g></g>
<g id="leaf"><path d="M0 0C-24-25-21-52 0-78C21-48 23-23 0 0Z" fill="url(#gold)"/><path d="M0 0Q-3-39 0-73" fill="none" stroke="#55421a" stroke-width="1"/><g fill="none" stroke="#6a541b" stroke-width=".55" opacity=".7">${leafVeins}</g><path d="M-4-8Q-22-39-2-72" fill="none" stroke="#fff2ac" stroke-width=".5"/></g>
<g id="bud"><path d="M0 8C-15-2-15-26-2-35C14-34 19-7 0 8Z" fill="url(#gold)"/><path d="M0 7Q-6-12-2-30M0 7Q9-9 7-24" fill="none" stroke="#775d20" stroke-width=".8"/><path d="M-10 0L0 11L10-2M0 11L0 24" fill="none" stroke="#c4a64b" stroke-width="1.5"/></g>
</defs>`;
const leaf = (x, y, r, s = 1) =>
  `<use href="#leaf" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`;
const flower = (x, y, s, r = 0) =>
  `<use href="#flower" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`;
const spray = `<g fill="none" stroke="#b99a44" stroke-linecap="round"><path d="M48 715C60 581 213 528 206 410S122 209 288 85" stroke-width="2.1"/><path d="M63 651C149 591 293 625 349 451M115 583C77 486 42 430 84 303M206 430C275 375 383 315 354 197M173 297C217 241 182 172 160 149" stroke-width="1.5"/><path d="M240 575C309 572 407 493 412 395M78 527C6 487 14 413 39 402M252 363C310 394 335 373 325 354M187 221C278 220 345 132 330 71" stroke-width=".8"/><path d="M350 454C428 461 427 377 393 380C368 383 381 416 400 402M85 301C37 291 39 238 64 241C87 244 77 267 63 258M289 85C329 39 296 9 272 31" stroke-width="1"/></g>
${[
  [66, 647, -70, 0.8],
  [101, 610, 58, 0.7],
  [180, 570, -28, 0.8],
  [271, 562, 73, 0.7],
  [312, 521, -22, 0.65],
  [104, 548, -76, 0.7],
  [77, 465, 38, 0.65],
  [85, 390, -37, 0.7],
  [202, 490, 68, 0.7],
  [204, 416, -67, 0.7],
  [246, 387, 49, 0.7],
  [304, 331, -30, 0.75],
  [354, 277, 63, 0.6],
  [182, 304, -76, 0.8],
  [185, 255, 38, 0.65],
  [230, 161, -32, 0.65],
  [290, 111, 69, 0.7],
]
  .map((a) => leaf(...a))
  .join("")}
${flower(104, 401, 0.96, -10)}${flower(309, 492, 0.7, 22)}${flower(208, 228, 0.84, 8)}${flower(349, 188, 0.56, -16)}${flower(291, 77, 0.38, 30)}
<use href="#bud" transform="translate(163 147) rotate(-35) scale(.8)"/><use href="#bud" transform="translate(410 390) rotate(12) scale(.6)"/>
<g fill="#f4cd42"><circle cx="40" cy="342" r="3"/><circle cx="363" cy="378" r="2"/><circle cx="144" cy="204" r="2.5"/><circle cx="290" cy="272" r="2"/><circle cx="334" cy="115" r="2.7"/></g>`;
const border = `<g fill="none" stroke="#b59a48" stroke-width="1.1"><path d="M-20 133C125-4 243 218 414 99S661 16 830 115S1060 175 1220 45"/><path d="M30 160C187 36 308 126 406 138S644 169 784 88S1048 6 1220 132"/></g>${[
  [70, 114, -65, 0.6],
  [194, 102, 38, 0.8],
  [290, 144, 70, 0.5],
  [400, 99, -40, 0.7],
  [569, 76, 55, 0.6],
  [666, 100, -25, 0.7],
  [771, 90, 63, 0.6],
  [920, 130, -65, 0.65],
  [1083, 110, 45, 0.65],
  [1162, 72, -33, 0.7],
]
  .map((a) => leaf(...a))
  .join(
    "",
  )}${flower(120, 75, 0.76, 12)}${flower(347, 118, 0.42, -12)}${flower(506, 90, 0.92, 22)}${flower(734, 122, 0.46, 10)}${flower(901, 58, 0.75, -23)}${flower(1120, 136, 0.6, 4)}`;
function write(name, viewBox, body) {
  fs.writeFileSync(
    `public/brand/${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="none">${defs}${body}</svg>\n`,
  );
}
write("botanical-spray", "0 0 440 740", spray);
write("botanical-border", "0 0 1200 200", border);
write("botanical-bloom", "-100 -100 200 200", flower(0, 0, 1, 0));
console.log(
  "Created three standalone, original SVGs with petals, veins, stippling, stamens, leaves, buds and curling stems.",
);

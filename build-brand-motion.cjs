const fs = require("fs");
// Original hand-drawn lettering; all geometry remains editable, with no font dependency.
const letters = [
  "M69 65 C55 94 31 139 46 146 C65 156 107 101 126 67 C111 96 76 157 82 161 C96 164 137 97 148 67",
  "M129 121 L117 145 C133 119 155 105 153 118 L142 140 C146 146 159 133 166 127",
  "M189 112 C182 103 166 114 168 122 C170 127 184 125 180 133 C174 147 157 144 159 137 L195 122",
  "M218 113 C206 104 189 128 195 138 C201 148 221 133 229 123",
  "M226 120 L217 141 C235 114 245 108 241 119 C238 129 248 126 253 121",
  "M258 117 C250 130 245 143 253 141 C260 139 268 130 273 123 M266 101 L268 97",
  "M277 119 C267 140 249 181 253 183 C260 185 282 143 290 127 C301 109 311 115 303 130 C294 147 282 141 280 137 L316 120",
  "M343 86 C329 109 310 140 318 144 C325 149 344 129 350 122 M309 110 L354 106",
  "M345 130 C369 128 374 111 361 115 C347 119 335 142 349 143 C359 144 373 134 382 125",
  "M400 117 C390 105 371 133 379 141 C388 149 420 104 435 82 C425 102 398 143 405 145 C411 147 428 130 436 121",
];
const glyphs = {
  T: "M0 0H12M6 0V16",
  H: "M0 0V16M12 0V16M0 8H12",
  E: "M12 0H0V16H12M0 8H9",
  S: "M12 1C-3-4-3 8 6 8C15 8 15 20 0 15",
  O: "M6 0C-2 0-2 16 6 16C14 16 14 0 6 0Z",
  R: "M0 16V0H6C15 0 15 8 6 8H0M6 8L13 16",
  I: "M6 0V16",
};
function label(word, x, y, spacing) {
  return [...word]
    .map(
      (c, i) =>
        `<path d="${glyphs[c]}" transform="translate(${x + i * spacing} ${y})"/>`,
    )
    .join("");
}
const script = letters
  .map(
    (d, i) =>
      `<path class="logo-letter" pathLength="1" style="--ink-delay:${i === 0 ? 0.35 : 1.05 + (i - 1) * 0.21}s;--ink-duration:${i === 0 ? 0.75 : 0.3}s" d="${d}"/>`,
  )
  .join("");
const body = `<defs><clipPath id="MARK-disc"><circle cx="100" cy="111" r="65"/></clipPath></defs><circle class="logo-disc" cx="100" cy="111" r="65" fill="#f6d53b"/><g class="logo-small logo-top" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="square">${label("THE", 233, 45, 26)}</g><g class="logo-script" fill="none" stroke="#fff" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round">${script}</g><g clip-path="url(#MARK-disc)" fill="none" stroke="#080808" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${script}</g><g class="logo-small logo-bottom" fill="none" stroke="#fff" stroke-width="2.2">${label("STORIES", 180, 199, 25)}</g>`;
fs.writeFileSync(
  "public/brand/logo.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="15 20 440 210" role="img" aria-label="The Unscripted Stories">${body.replaceAll("MARK-", "brand-")}</svg>\n`,
);
fs.writeFileSync("content/logo-art.json", JSON.stringify({ body }));
const svg = fs.readFileSync("public/brand/botanical-spray.svg", "utf8");
let defs = svg.match(/<defs>[\s\S]*?<\/defs>/)[0];
let spray = svg.slice(svg.indexOf("</defs>") + 7).replace(/<\/svg>\s*$/, "");
// Split each branch into its own path so every offshoot grows from its own base.
spray = spray.replace(
  /<path d="([^"]+)" stroke-width="([^"]+)"\/>/g,
  (_, d, w) =>
    d
      .match(/M[^M]+/g)
      .map((part) => {
        const y = Number(part.match(/^M[\d.]+[ ,]([\d.]+)/)?.[1] || 715);
        return `<path class="vine-stem" pathLength="1" style="--grow-delay:${(((715 - y) / 630) * 1.3).toFixed(2)}s" d="${part}" stroke-width="${w}"/>`;
      })
      .join(""),
);
spray = spray.replace(
  /<use href="#(leaf|flower|bud)" transform="translate\((\d+) (\d+)\)([^"]*)"\/>/g,
  (_, part, x, y, rest) =>
    `<g transform="translate(${x} ${y})${rest}"><g class="vine-${part}" style="--grow-delay:${(0.35 + ((715 - Number(y)) / 630) * 1.8).toFixed(2)}s"><use href="#${part}"/></g></g>`,
);
spray = spray.replace(
  '<g fill="#f4cd42">',
  '<g class="vine-dots" fill="#f4cd42">',
);
let vine = defs + spray;
vine = vine
  .replace(/id="([^"]+)"/g, 'id="VINE-$1"')
  .replace(/href="#([^"]+)"/g, 'href="#VINE-$1"')
  .replace(/url\(#([^)]+)\)/g, "url(#VINE-$1)");
fs.writeFileSync("content/growing-vine.json", JSON.stringify({ body: vine }));

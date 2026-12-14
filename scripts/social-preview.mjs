import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const banner = fs.readFileSync('screenshots/empryo-banner-dark.svg', 'utf8');
const style = banner.match(/<style>([\s\S]*?)<\/style>/)[1]
  .replace(/@media[^\n]*\n?/g, '')
  .replace(/\.bob\{[^}]*\}/, '');
const wordmark = banner.match(/<g transform="translate\([^"]*\) scale\(0\.034\)">[\s\S]*?<\/svg><\/g>/)[0]
  .replace(/^<g transform="[^"]*"/, '<g transform="translate(936 62) scale(0.05)"');
const mote = banner.match(/<svg x="-30" y="-30"[\s\S]*?<\/svg>/)[0];

const tabs = [['Principles', 118], ['Verification', 140], ['Other', 84], ['Agents', 100]];
let x = 0;
const tabSvg = tabs.map(([label, w], i) => {
  const out = i === 0
    ? '<rect x="' + x + '" y="0" width="' + w + '" height="52" rx="12" fill="#A48CF2" fill-opacity=".14"/><text x="' + (x + 22) + '" y="33" class="tb" style="fill:#EBFAFA;font-weight:600">' + label + '</text>'
    : '<text x="' + (x + 22) + '" y="33" class="tb" style="fill:#7081D0">' + label + '</text>';
  x += w + 28;
  return out;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<style>${style}
.tb{font-size:22px}
.h{font-size:92px;font-weight:600;letter-spacing:-.025em}
.s{font-size:34px;fill:#7081D0}
.k{font-size:22px;fill:#7081D0}
.n{font-size:44px;font-weight:600}
</style>
<rect width="1200" height="630" fill="#171928"/>
<g transform="translate(96 90)"><svg x="-30" y="-30" width="60" height="60" viewBox="-47 -47 94 94" overflow="visible">${mote.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg></g>
<text class="cap" x="1120" y="64" text-anchor="end" style="font-size:16px">MADE FOR</text>
${wordmark}
<rect x="80" y="148" width="1040" height="1.5" fill="#323449"/>
<text class="h" x="80" y="296">PStack</text>
<text class="s" x="82" y="352">Your pstack skills and agents, in one tab.</text>
<rect x="80" y="404" width="540" height="52" rx="14" fill="#212337" stroke="#323449"/>
<g transform="translate(80 404)">${tabSvg}</g>
<g transform="translate(700 404)">
<text class="n" x="0" y="40">Use poteto</text>
</g>
<text class="k" x="82" y="500">Principles · Verification · Agents · one tap to /profile poteto</text>
</svg>`;

fs.writeFileSync('/tmp/pstack-social.svg', svg);
execFileSync('rsvg-convert', ['-w', '1200', '-h', '630', '-o', 'screenshots/social-preview.png', '/tmp/pstack-social.svg']);
const bytes = fs.readFileSync('screenshots/social-preview.png');
const w = bytes.readUInt32BE(16), h = bytes.readUInt32BE(20);
console.log(w + 'x' + h, (bytes.length / 1024).toFixed(0) + ' KB');
if (w !== 1200 || h !== 630 || bytes.length >= 300 * 1024) process.exit(1);

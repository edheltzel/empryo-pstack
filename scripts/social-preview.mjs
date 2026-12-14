import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const banner = fs.readFileSync('screenshots/empryo-banner-dark.svg', 'utf8');
const style = banner.match(/<style>([\s\S]*?)<\/style>/)[1]
  .split('\n')
  .filter((line) => !/^(\.bob|@keyframes|\.sh|\.t\{|@media|\.cap)/.test(line) && !/animation:/.test(line))
  .join('\n');
const wordmark = banner.match(/<g transform="translate\([^"]*\) scale\(0\.034\)">([\s\S]*?<\/svg>)<\/g>/)[1];
const mote = banner.match(/<svg x="-30" y="-30"[\s\S]*?<\/svg>/)[0]
  .replace('x="-30" y="-30" width="60" height="60"', 'x="-150" y="-150" width="300" height="300"');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="PStack for Empryo. Your pstack skills and agents, in one tab.">
<style>
${style}
text{font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Helvetica,Arial,sans-serif;fill:#EBFAFA}
.mu{fill:#7081D0}.cap{font-family:ui-monospace,Menlo,monospace;font-size:28px;letter-spacing:.12em;fill:#A48CF2}
</style>
<rect width="1200" height="630" fill="#171928"/>
<rect x="24" y="24" width="1152" height="582" rx="28" fill="none" stroke="#323449" stroke-width="2"/>
<ellipse cx="300" cy="480" rx="90" ry="12" fill="#A48CF2" opacity=".25"/>
<g transform="translate(300 300)">${mote}</g>
<text class="cap" x="560" y="150">PSTACK MORPH</text>
<text x="556" y="290" style="font-size:150px;font-weight:700;letter-spacing:-3px">PStack</text>
<text x="560" y="360" style="font-size:38px;font-weight:600">Your pstack skills and agents,</text>
<text x="560" y="410" style="font-size:38px;font-weight:600">in one tab.</text>
<text class="mu" x="560" y="466" style="font-size:32px">Principles, Verification, Agents.</text>
<rect x="560" y="506" width="300" height="64" rx="14" fill="#212337" stroke="#323449" stroke-width="2"/>
<text class="cap" x="582" y="548" style="font-size:26px;letter-spacing:0;fill:#37F499">/profile poteto</text>
<text class="cap" x="1152" y="512" text-anchor="end" style="font-size:24px">MADE FOR</text>
<g transform="translate(968 568)"><g transform="scale(0.05)">${wordmark}</g></g>
</svg>`;

fs.writeFileSync('screenshots/social-preview.svg', svg);
execFileSync('rsvg-convert', ['-w', '1200', '-h', '630', '-o', 'screenshots/social-preview.png', 'screenshots/social-preview.svg']);
const bytes = fs.readFileSync('screenshots/social-preview.png');
const w = bytes.readUInt32BE(16), h = bytes.readUInt32BE(20);
console.log(w + 'x' + h, (bytes.length / 1024).toFixed(0) + ' KB');
if (w !== 1200 || h !== 630 || bytes.length >= 300 * 1024) process.exit(1);

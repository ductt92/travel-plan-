// After `next build`: the page ships no React runtime (unstable_runtimeJS false), so Next's <div id="__next">
// wrapper does nothing. Take it out so the page is body > header.nav, main, footer.closing, as the design kit's
// layout and checks expect.
import { readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../out/index.html', import.meta.url);
let html = readFileSync(file, 'utf8');
const open = '<div id="__next">';
const start = html.indexOf(open);
if (start === -1) throw new Error('unwrap: no <div id="__next"> in out/index.html');
const end = html.indexOf('</footer></div>', start);
if (end === -1) throw new Error('unwrap: the wrapper does not end right after the footer');
html = html.slice(0, start) + html.slice(start + open.length, end + '</footer>'.length) + html.slice(end + '</footer></div>'.length);
writeFileSync(file, html);
console.log('unwrap: removed <div id="__next"> from out/index.html');

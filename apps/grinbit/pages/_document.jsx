import { Html, Head, Main, NextScript } from 'next/document';

// The page shell: the design kit's styles (public/assets, served under /grinbit/), the palette and page CSS last
// (public/page.css). The page ships no React runtime (pages/index.jsx: unstable_runtimeJS false), so the kit's
// scripts at the end of <body> own the motion, with nothing to hydrate over them. Paths are relative to /grinbit/.
const KIT_CSS = [
  'assets/system.css', 'assets/ui/cards.css', 'assets/motion/motion.css', 'assets/layout/layout.css', 'assets/icons/icon.css',
  'assets/ui/base.css', 'assets/ui/pipeline-board/fragment.css', 'assets/ui/integrations/fragment.css',
  'assets/ui/checklist/fragment.css', 'assets/ui/notify/fragment.css', 'assets/ui/chat/fragment.css', 'assets/ui/stat/fragment.css',
  'assets/diagrams/diagram.css', 'assets/scenes/scenes.css', 'assets/scenes/dot-becomes-the-full-stop/scene.css',
  'page.css',
];

// marks script early so the entrance, the moment and the scene are styled before they mount (each has a safety timeout)
const EARLY = `(function(){var c=document.documentElement.classList;c.add('m-enter','mo-js','sc-js');setTimeout(function(){c.add('m-enter-done')},700);setTimeout(function(){c.add('mo-safe','sc-safe')},2500)})();`;

// Download PDF: the browser's print dialog (Save as PDF); the print layout is in public/page.css
const PRINT = `document.querySelectorAll('[data-print]').forEach(function(b){b.addEventListener('click',function(){window.print()})});`;

const MODULES = ['assets/system.js', 'assets/motion/motion.js', 'assets/layout/layout.js', 'assets/scenes/scenes.js', 'assets/diagrams/mount.js'];

export default function Document() {
  return (
    <Html lang="en" data-type="service" data-radius="soft" data-buttons="tonal" data-motion="">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400..700&family=Hanken+Grotesk:wght@400..600&display=swap" rel="stylesheet" />
        {KIT_CSS.map((href) => <link key={href} rel="stylesheet" href={href} />)}
        <script dangerouslySetInnerHTML={{ __html: EARLY }} />
        <link rel="modulepreload" href="assets/moments/moments.js" />
        <link rel="modulepreload" href="assets/moments/lib.js" />
        <link rel="modulepreload" href="assets/moments/line-carries-colour/moment.js" />
      </Head>
      <body>
        <Main />
        <NextScript />
        <script dangerouslySetInnerHTML={{ __html: PRINT }} />
        {MODULES.map((src) => <script key={src} type="module" src={src} />)}
      </body>
    </Html>
  );
}

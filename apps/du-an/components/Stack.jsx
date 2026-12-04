// The stack grid: one row per group (front end, mobile and data, back end, cloud, quality); logos in public/icons.
// The section sits on the inverse ground; the line-carries-colour moment brings that ground in as it scrolls up.
const STACK = [
  ['React', 'react'], ['Next.js', 'nextjs'], ['Vue.js', 'vue'], ['Nuxt', 'nuxt'], ['Angular', 'angular'], ['TypeScript', 'typescript'], ['Tailwind CSS', 'tailwindcss'], ['Three.js', 'threejs'],
  ['GSAP', 'gsap'], ['React Native', 'react'], ['Expo', 'expo-icon'], ['Redux', 'redux'], ['GraphQL', 'graphql'], ['Apollo', 'apollostack'], ['Material UI', 'material-ui'], ['Ant Design', 'ant-design'],
  ['Go', 'go'], ['Node.js', 'nodejs'], ['NestJS', 'nestjs'], ['.NET', 'dotnet'], ['Python', 'python'], ['PostgreSQL', 'postgres'], ['Redis', 'redis'], ['Firebase', 'firebase'],
  ['Docker', 'docker'], ['Kubernetes', 'kubernetes'], ['Helm', 'helm'], ['Google Cloud', 'google-cloud'], ['AWS', 'aws'], ['Azure', 'azure'], ['Vercel', 'vercel'], ['SAP', 'sap'],
  ['Playwright', 'playwright'], ['Qt', 'qt'], ['Matplotlib', 'matplotlib-icon'], ['Okta', 'okta'], ['Jest', 'jest'], ['Storybook', 'storybook'], ['Swagger', 'swagger'], ['Git', 'git-icon'],
];

export default function Stack() {
  return (
    <section
      className="section ground-inverse"
      id="stack"
      style={{ '--hm': '2' }}
      data-moment="line-carries-colour"
      data-moment-opts='{"from": "base"}'
      aria-labelledby="st-h"
    >
      <div className="wrap">
        <div className="section-head">
          <h2 id="st-h">The stack we ship with. <span className="muted">Every tool here runs in a delivered product.</span></h2>
        </div>
        <div className="stackwrap ui ui-stack">
          <ul className="stackgrid">
            {STACK.map(([name, file]) => (
              <li key={name}>
                <img src={`icons/${file}.svg`} alt="" width="64" height="64" />
                <span className="t-label">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// what one product of ours is made of, as a pulsing hub diagram (assets/diagrams; icons in public/assets/icons)
const PRODUCT = {
  layout: 'hub',
  alt: 'One product we build: a web app, a mobile app, a Go API, an admin portal, SAP sync, single sign-on, cloud deploys and Python analytics.',
  center: { label: 'Your product' },
  spokes: [
    { label: 'Web app', icon: 'nextjs' },
    { label: 'Mobile app', icon: 'react' },
    { label: 'Go API', icon: 'go' },
    { label: 'Admin portal', icon: 'angular' },
    { label: 'SAP sync', icon: 'sap' },
    { label: 'Single sign-on', icon: 'okta' },
    { label: 'Cloud deploys', icon: 'google-cloud' },
    { label: 'Analytics', icon: 'python' },
  ],
};

export default function More() {
  return (
      <section className="section ground-inverse" id="more" style={{ '--h': '2', '--hm': '2' }} aria-labelledby="mo-h">
        <div className="wrap">
          <div className="section-head"><h2 id="mo-h">Eight more domains. <span className="muted">From insurance to travel booking.</span></h2></div>
          <div className="grid">
            <ul className="rows span-6">
              <li><span className="rows__name">ERP and e-commerce</span><p>Product and cart APIs, a pricing microservice.</p><span className="rows__value">Go, Gin, React</span></li>
              <li><span className="rows__name">Social networks</span><p>Feeds and communities for teams of 12 to 21.</p><span className="rows__value">Next.js, GraphQL, AWS</span></li>
              <li><span className="rows__name">HR and attendance</span><p>Face-recognition check-in app with an admin site.</p><span className="rows__value">React Native, NestJS</span></li>
              <li><span className="rows__name">Travel booking</span><p>Tour booking from the backend to the interface.</p><span className="rows__value">Go, Next.js</span></li>
            </ul>
            <ul className="rows span-6 start-7">
              <li><span className="rows__name">Insurance and automotive</span><p>Customer portals on web and mobile.</p><span className="rows__value">Vue, Nuxt, React Native</span></li>
              <li><span className="rows__name">Events and exhibitions</span><p>Exhibition sites for clients in Japan.</p><span className="rows__value">NestJS, Nuxt</span></li>
              <li><span className="rows__name">Fintech and healthcare</span><p>A crypto trading interface and a health app.</p><span className="rows__value">Next.js, Firebase</span></li>
              <li><span className="rows__name">Design systems</span><p>An open-source React UI kit of 80+ components.</p><span className="rows__value">React, Storybook, npm</span></li>
            </ul>
          </div>
          <div className="frame more__dg">
            <div className="dg" data-diagram={JSON.stringify(PRODUCT)} />
          </div>
          <div className="stats">
            <div className="stat"><p className="t-stat">10+</p><p className="t-small muted">years building software</p></div>
            <div className="stat"><p className="t-stat">20+</p><p className="t-small muted">projects delivered</p></div>
            <div className="stat"><p className="t-stat">12</p><p className="t-small muted">business domains</p></div>
            <div className="stat"><p className="t-stat">5–21</p><p className="t-small muted">people on the teams we ran in</p></div>
          </div>
        </div>
      </section>
  );
}

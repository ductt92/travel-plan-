export default function Services() {
  return (
      <section className="section" id="services" aria-labelledby="sv-h">
        <div className="wrap">
          <div className="grid">
            <div className="span-5">
              <div className="section-head"><h2 id="sv-h">Six services. <span className="muted">From the screen to the server.</span></h2></div>
              <ul className="rows">
                <li><span className="rows__name">Web apps and admin portals</span><p>Customer sites, dashboards, multi-language CMS.</p><span className="rows__value">React, Next, Vue, Angular</span></li>
                <li><span className="rows__name">iOS and Android apps</span><p>One codebase, bookings, push notifications.</p><span className="rows__value">React Native, Expo</span></li>
                <li><span className="rows__name">Backends, APIs and data</span><p>REST, GraphQL, microservices, Python analytics.</p><span className="rows__value">Go, NestJS, .NET, Python</span></li>
                <li><span className="rows__name">3D web and motion</span><p>Products you can turn, scroll-led motion.</p><span className="rows__value">Three.js, GSAP</span></li>
                <li><span className="rows__name">Enterprise integration</span><p>SAP, single sign-on, carrier tracking.</p><span className="rows__value">SAP, Entra ID, Okta</span></li>
                <li><span className="rows__name">Cloud and CI/CD</span><p>Containers, automatic releases, monitoring.</p><span className="rows__value">Docker, Kubernetes</span></li>
              </ul>
            </div>
            <div className="frame span-6 start-7" role="img" aria-label="Enterprise systems we have integrated: SAP, Microsoft Entra ID, Okta, Microsoft Graph and Firebase">
              <div className="stage stage--fade-b"><div className="at-corner" style={{ '--ax': '40px', '--ay': '48px' }} data-ui-loop="">
                <div className="ui ui-panel ui-apps" data-ui="integrations">
                  <div className="ui-head"><div className="ui-title">Connected systems</div><span className="ui-spacer"></span><div className="ui-meta" data-apps-count="">4 connected</div></div>
                  <ul className="ui-apps__list">
                    <li className="ui-app is-on"><span className="ui-logo ui-logo--sm"><img src="icons/sap.svg" alt="" /></span><span className="ui-app__text"><span className="ui-app__name">SAP ECC / EWM</span><span className="ui-app__sub">Pulls production orders over OData</span></span><span className="ui-app__state"><span className="ui-chip ui-app__on">Connected</span><button className="ui-btn ui-btn--ghost ui-btn--sm ui-app__connect" type="button" tabIndex="-1"><span className="ui-spin ui-app__spin" aria-hidden="true"></span><span>Connect</span></button></span></li>
                    <li className="ui-app is-on"><span className="ui-logo ui-logo--sm"><img src="icons/microsoft-icon.svg" alt="" /></span><span className="ui-app__text"><span className="ui-app__name">Microsoft Entra ID</span><span className="ui-app__sub">Single sign-on for plant staff</span></span><span className="ui-app__state"><span className="ui-chip ui-app__on">Connected</span><button className="ui-btn ui-btn--ghost ui-btn--sm ui-app__connect" type="button" tabIndex="-1"><span className="ui-spin ui-app__spin" aria-hidden="true"></span><span>Connect</span></button></span></li>
                    <li className="ui-app" data-apps-target=""><span className="ui-logo ui-logo--sm"><img src="icons/okta.svg" alt="" /></span><span className="ui-app__text"><span className="ui-app__name">Okta</span><span className="ui-app__sub">OAuth2 and OIDC for partner portals</span></span><span className="ui-app__state"><span className="ui-chip ui-app__on">Connected</span><button className="ui-btn ui-btn--ghost ui-btn--sm ui-app__connect" type="button" tabIndex="-1"><span className="ui-spin ui-app__spin" aria-hidden="true"></span><span>Connect</span></button></span></li>
                    <li className="ui-app is-on"><span className="ui-logo ui-logo--sm"><img src="icons/microsoft-icon.svg" alt="" /></span><span className="ui-app__text"><span className="ui-app__name">Microsoft Graph</span><span className="ui-app__sub">Sends proof-of-delivery emails</span></span><span className="ui-app__state"><span className="ui-chip ui-app__on">Connected</span><button className="ui-btn ui-btn--ghost ui-btn--sm ui-app__connect" type="button" tabIndex="-1"><span className="ui-spin ui-app__spin" aria-hidden="true"></span><span>Connect</span></button></span></li>
                    <li className="ui-app is-on"><span className="ui-logo ui-logo--sm"><img src="icons/firebase.svg" alt="" /></span><span className="ui-app__text"><span className="ui-app__name">Firebase</span><span className="ui-app__sub">Live chat and cloud functions</span></span><span className="ui-app__state"><span className="ui-chip ui-app__on">Connected</span><button className="ui-btn ui-btn--ghost ui-btn--sm ui-app__connect" type="button" tabIndex="-1"><span className="ui-spin ui-app__spin" aria-hidden="true"></span><span>Connect</span></button></span></li>
                  </ul>
                </div>
              </div></div>
            </div>
          </div>
        </div>
      </section>
  );
}

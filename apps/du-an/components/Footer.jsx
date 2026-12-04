export default function Footer() {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Tell us what you need built</h2>
            <p>Send a few lines about the product. We reply with an approach, a timeline and a cost estimate.</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href="mailto:hello@capability.example?subject=Project%20brief">Send a project brief<svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg></a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="#top" aria-label="Back to the top"><img src="brand/logo.svg" alt="" width="36" height="32" /></a>
              <p className="footer__lede">Web, mobile and APIs, end to end.</p>
            </div>
            <div className="span-2 footer__col"><h3>Services</h3><ul><li><a href="#services">Web and mobile</a></li><li><a href="#services">Backends</a></li></ul></div>
            <div className="span-2 footer__col"><h3>Stack</h3><ul><li><a href="#stack">Tools</a></li><li><a href="#services">Integrations</a></li></ul></div>
            <div className="span-2 footer__col"><h3>Domains</h3><ul><li><a href="#domains">In detail</a></li><li><a href="#more">All twelve</a></li></ul></div>
            <div className="span-2 footer__col"><h3>Approach</h3><ul><li><a href="#approach">How we work</a></li><li><a href="#contact">Contact</a></li></ul></div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 Capability profile</span>
            <div className="socials"></div>
            <span className="t-small">Product names and logos are trademarks of their owners</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

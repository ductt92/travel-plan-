export default function Nav() {
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href="#top"><span className="mark" data-mark="ring" aria-hidden="true"></span>Capability<span className="logo-tail">&nbsp;profile</span></a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item"><a className="nav__link" href="#services">Services</a></div>
          <div className="nav__item"><a className="nav__link" href="#stack">Stack</a></div>
          <div className="nav__item"><a className="nav__link" href="#domains">Domains</a></div>
          <div className="nav__item"><a className="nav__link" href="#approach">Approach</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="mailto:hello@capability.example?subject=Project%20brief">Send a project brief</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Open the menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}

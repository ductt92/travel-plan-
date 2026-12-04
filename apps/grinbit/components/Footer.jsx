// contact: email, phone, WhatsApp and Zalo (the same number)
const PHONE = '+84 983 831 222';
const TEL = 'tel:+84983831222';
const WHATSAPP = 'https://wa.me/84983831222';
const ZALO = 'https://zalo.me/0983831222';

export default function Footer() {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Tell us what you need built</h2>
            <p>Send a few lines about the product. We reply with an approach, a timeline and a cost estimate.</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href="mailto:dcuttph03526@gmail.com?subject=Project%20brief">Send a project brief<svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg></a>
          <p className="closing__alt">Or call <a href={TEL}>{PHONE}</a>, or message us on <a href={WHATSAPP} target="_blank" rel="noopener">WhatsApp</a> or <a href={ZALO} target="_blank" rel="noopener">Zalo</a>.</p>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="#top"><img src="brand/logo.svg" alt="" width="32" height="28" />Grinbit</a>
              <p className="footer__lede">Web, mobile and APIs, end to end.</p>
            </div>
            <div className="span-2 footer__col"><h3>Services</h3><ul><li><a href="#services">Web and mobile</a></li><li><a href="#services">Backends</a></li><li><a href="#stack">Stack</a></li></ul></div>
            <div className="span-2 footer__col"><h3>Domains</h3><ul><li><a href="#domains">In detail</a></li><li><a href="#more">All twelve</a></li><li><a href="#approach">How we work</a></li></ul></div>
            <div className="span-4 footer__col"><h3>Contact</h3><ul>
              <li><a href="mailto:dcuttph03526@gmail.com">dcuttph03526@gmail.com</a></li>
              <li><a href={TEL}>{PHONE}</a></li>
              <li><a href={WHATSAPP} target="_blank" rel="noopener">WhatsApp</a></li>
              <li><a href={ZALO} target="_blank" rel="noopener">Zalo</a></li>
            </ul></div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Domains() {
  return (
      <section className="section g2" id="domains" aria-labelledby="dm-h">
        <div className="wrap">
          <div className="group">
            <div className="section-head"><h2 id="dm-h">Four business domains, <span className="muted">from pharma plants to review analytics.</span></h2></div>
            <div className="grid">
              <article className="card card--row card--open span-6">
                <h3>Batch record system for pharma plants</h3>
                <p>A Go backend for the whole batch workflow, synced with SAP, e-signatures at each step, sign-in through Entra ID.</p>
                <div className="panel">
                  <div className="stage"><div className="at-rise fit" style={{ '--fit-max': '340px', '--ax': 'max(24px, 50% - 170px)', '--ay': '40px', '--ay-sm': '16px' }} data-ui-loop="">
                    <div className="ui ui-panel ui-checks" data-ui="checklist">
                      <div className="ui-checks__head"><div className="ui-title">Batch 24-118 · tablets</div><span className="ui-spacer"></span><div className="ui-meta" data-checks-count="">2 of 5</div></div>
                      <div className="ui-checks__bar"><i data-checks-bar="" style={{ '--k': '0.4' }}></i></div>
                      <ul className="ui-checks__list">
                        <li className="ui-check is-done"><span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-check__label">Production order from SAP</span></li>
                        <li className="ui-check is-done"><span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-check__label">Line clearance signed by QA</span></li>
                        <li className="ui-check"><span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-check__label">Record line output</span></li>
                        <li className="ui-check"><span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-check__label">Finished goods inspection</span></li>
                        <li className="ui-check"><span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-check__label">Reconcile and release the batch</span></li>
                      </ul>
                    </div>
                  </div></div>
                </div>
              </article>
              <article className="card card--row card--open span-6">
                <h3>Logistics: international express delivery</h3>
                <p>A booking site and an admin portal in Next.js and NestJS, tracking FedEx, DHL, UPS and Yamato, labels and barcodes.</p>
                <div className="panel">
                  <div className="stage stage--fade-b"><div className="at-rise fit" style={{ '--fit-max': '380px', '--ax': '32px', '--ay': 'calc(100% - 180px)', '--ay-sm': 'calc(100% - 180px)' }}>
                    <div className="ui ui-notify" data-ui="notify">
                      <ul className="ui-notify__list" data-notify-list="">
                        <li className="ui-note"><span className="ui-avatar ui-note__av" data-tone="2">DH</span><span className="ui-note__text"><span className="ui-note__title">Delivered in Osaka<time>now</time></span><span className="ui-note__body">Proof-of-delivery email sent to the shipper</span></span><span className="ui-btn ui-btn--sm ui-note__btn">Open</span></li>
                        <li className="ui-note"><span className="ui-avatar ui-note__av" data-tone="5">FX</span><span className="ui-note__text"><span className="ui-note__title">FedEx in transit<time>12m</time></span><span className="ui-note__body">Waybill 7781 left the Noi Bai hub</span></span></li>
                        <li className="ui-note"><span className="ui-note__ico"><svg className="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4" /></svg></span><span className="ui-note__text"><span className="ui-note__title">40 labels and barcodes printed<time>1h</time></span><span className="ui-note__body">Exported with an Excel sheet for the warehouse</span></span></li>
                      </ul>
                    </div>
                  </div></div>
                </div>
              </article>
            </div>
          </div>
          <div className="grid">
            <article className="card card--row card--open span-6">
              <h3>E-learning platform for Japanese schools</h3>
              <p>Live chat with teachers, voice-to-screen practice and handwriting drills, built on Next.js, GraphQL and Firebase.</p>
              <div className="panel">
                <div className="stage stage--fade-b"><div className="at-rise to-edge fit" style={{ '--fit-max': '400px', '--ax': 'max(24px, 50% - 200px)', '--ay': '40px', '--ay-sm': '16px' }}>
                  <div className="ui ui-panel ui-chat" data-ui="chat">
                    <div className="ui-head"><span className="ui-agent" aria-hidden="true"></span><div className="ui-title">Ms Hanh · JLPT N4</div><span className="ui-chat__online">Online</span><span className="ui-spacer"></span></div>
                    <div className="ui-chat__body">
                      <div className="ui-chat__day">Today, 20:05</div>
                      <div className="ui-msg ui-msg--me" data-chat-q=""><span className="ui-msg__text">What is the te-form of 食べます?</span></div>
                      <div className="ui-msg ui-msg--bot" data-chat-a="">
                        <span className="ui-agent ui-msg__av" aria-hidden="true"></span>
                        <span className="ui-msg__col">
                          <span className="ui-chat__typing" aria-hidden="true"><i></i><i></i><i></i></span>
                          <span className="ui-chat__answer">It is <b>食べて</b>. For group 2 verbs, drop ます and add て.</span>
                        </span>
                      </div>
                    </div>
                    <div className="ui-chat__input"><span className="ui-chat__ph">Write a message</span><span className="ui-chat__send" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></span></div>
                  </div>
                </div></div>
              </div>
            </article>
            <article className="card card--row card--open span-6">
              <h3>Data mining: review and social media analytics</h3>
              <p>A Python desktop app that collects reviews and posts, then runs word frequency, sentiment, semantic networks and period dashboards.</p>
              <div className="panel">
                <div className="stage stage--fade-b"><div className="at-corner" style={{ '--ax': '32px', '--ay': '48px' }}>
                  <div className="ui ui-panel ui-stat" data-ui="stat" data-from="64" data-to="72" data-suffix="%">
                    <div className="ui-stat__head">
                      <div className="ui-stat__top">
                        <span className="ui-stat__label">Positive reviews</span>
                        <span className="ui-stat__range">Last 14 days<svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.5 3.5 3.5 3.5-3.5" /></svg></span>
                      </div>
                      <div className="ui-stat__line">
                        <span className="ui-stat__num" data-stat-num="">72%</span>
                        <span className="ui-chip ui-chip--plain ui-stat__delta"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 9.5v-7M3 5.5l3-3 3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>8 pts</span>
                        <span className="ui-stat__sub">vs. the 14 days before</span>
                      </div>
                    </div>
                    <div className="ui-stat__chart">
                      <svg className="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
                        <path className="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400" />
                        <path className="ui-stat__cover" fillRule="evenodd" d="" />
                        <g className="ui-stat__bars"><rect rx="3" x="0.00" y="49.04" width="21.14" height="70.96" /><rect rx="3" x="29.14" y="40.86" width="21.14" height="79.14" /><rect rx="3" x="58.29" y="44.95" width="21.14" height="75.05" /><rect rx="3" x="87.43" y="36.76" width="21.14" height="83.24" /><rect rx="3" x="116.57" y="42.22" width="21.14" height="77.78" /><rect rx="3" x="145.71" y="34.04" width="21.14" height="85.96" /><rect rx="3" x="174.86" y="38.13" width="21.14" height="81.87" /><rect rx="3" x="204.00" y="29.94" width="21.14" height="90.06" /><rect rx="3" x="233.14" y="35.40" width="21.14" height="84.60" /><rect rx="3" x="262.29" y="25.85" width="21.14" height="94.15" /><rect rx="3" x="291.43" y="31.31" width="21.14" height="88.69" /><rect rx="3" x="320.57" y="23.12" width="21.14" height="96.88" /><rect rx="3" x="349.71" y="27.21" width="21.14" height="92.79" /><rect rx="3" x="378.86" y="16.30" width="21.14" height="103.70" /></g>
                      </svg>
                      <div className="ui-stat__axis" aria-hidden="true"><span>Nov 20</span><span>Nov 27</span><span>Today</span></div>
                    </div>
                  </div>
                </div></div>
              </div>
            </article>
          </div>
        </div>
      </section>
  );
}

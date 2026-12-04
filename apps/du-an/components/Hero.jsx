export default function Hero() {
  return (
      <section className="hero hero--split" data-enter="" aria-labelledby="hero-h">
        <div className="wrap"><div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <p className="hero__kicker"><span className="dot" aria-hidden="true"></span>20+ projects delivered since 2016</p>
            <h1 id="hero-h">Web, mobile and APIs, built end to end</h1>
            <p className="hero__lead">Ten years of software for pharma, logistics, ERP, e-learning and data analytics. We build the interface and the backend, then ship it to Kubernetes and keep it running.</p>
            <div className="btn-row"><a className="btn btn--primary" href="mailto:hello@capability.example?subject=Project%20brief">Send a project brief<svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg></a><button className="btn btn--secondary" type="button" data-print="">Download PDF</button></div>
          </div>
          <div className="hero__media span-6 start-7" role="img" aria-label="A Go backend release: fetch, tests with coverage, a Docker build and a Helm deploy to Kubernetes">
            <div className="stage"><div className="at-rise fit" style={{ '--fit-max': '520px', '--ax': 'max(24px, 50% - 260px)', '--ay': '48px', '--ay-sm': '24px' }} data-ui-loop="">
              <div className="ui ui-panel ui-pipe" data-ui="pipeline-board">
                <div className="ui-pipe__head">
                  <svg className="ui-icon ui-pipe__branch" viewBox="0 0 16 16" aria-hidden="true"><circle cx="4.5" cy="3.5" r="1.5" /><circle cx="4.5" cy="12.5" r="1.5" /><circle cx="11.5" cy="5" r="1.5" /><path d="M4.5 5v6M11.5 6.5c0 2.6-2.2 3.6-5.6 4.6" /></svg>
                  <span className="ui-pipe__repo">batch-record/api</span><i className="ui-pipe__slash">/</i><code className="ui-pipe__ref">main</code>
                  <span className="ui-pipe__run">#412</span>
                  <span className="ui-spacer"></span>
                  <span className="ui-pipe__total"><svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8.5" r="5.5" /><path d="M8 5.5v3l2 1.25M6.5 1.75h3" /></svg><span data-pipe-total="">2m 04s</span></span>
                  <span className="ui-chip ui-chip--ink ui-chip--live ui-pipe__chip" data-pipe-chip="" data-done="Passed">Running</span>
                </div>
                <div className="ui-pipe__commit">
                  <span className="ui-avatar" data-tone="4">TD</span>
                  <span className="ui-pipe__msg">E-signature for finished goods inspection</span>
                  <code className="ui-pipe__sha">7c2e91b</code>
                  <button className="ui-btn ui-btn--ghost ui-btn--sm ui-pipe__btn" type="button" tabIndex="-1" data-pipe-btn="" data-done="Re-run">Cancel</button>
                </div>
                <ol className="ui-pipe__steps">
                  <li className="ui-pipe__step is-done" data-step="checkout"><span className="ui-pipe__ico"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-pipe__name"><span className="ui-pipe__tool" aria-hidden="true"><img src="assets/ui/icons/git.svg" alt="" /></span><span className="ui-pipe__nm">Checkout</span></span><code className="ui-pipe__cmd">git fetch</code><span className="ui-pipe__time" data-time="">3s</span><span className="ui-pipe__bar"><i></i></span></li>
                  <li className="ui-pipe__step is-done" data-step="install"><span className="ui-pipe__ico"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-pipe__name"><span className="ui-pipe__tool" aria-hidden="true"><img src="icons/go.svg" alt="" /></span><span className="ui-pipe__nm">Modules</span></span><code className="ui-pipe__cmd">go mod download</code><span className="ui-pipe__time" data-time="">21s</span><span className="ui-pipe__bar"><i></i></span></li>
                  <li className="ui-pipe__step is-run" data-step="test" style={{ '--k': '0.6' }}><span className="ui-pipe__ico"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-pipe__name"><span className="ui-pipe__tool" aria-hidden="true"><img src="icons/postgres.svg" alt="" /></span><span className="ui-pipe__nm">Test</span></span><code className="ui-pipe__cmd">go test ./...</code><span className="ui-pipe__time" data-time="52s">31s</span><span className="ui-pipe__bar"><i></i></span></li>
                  <li className="ui-pipe__step" data-step="build"><span className="ui-pipe__ico"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-pipe__name"><span className="ui-pipe__tool" aria-hidden="true"><img src="assets/ui/icons/docker.svg" alt="" /></span><span className="ui-pipe__nm">Build</span></span><code className="ui-pipe__cmd">docker build .</code><span className="ui-pipe__time" data-time="34s">Queued</span><span className="ui-pipe__bar"><i></i></span></li>
                  <li className="ui-pipe__step" data-step="deploy"><span className="ui-pipe__ico"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-pipe__name"><span className="ui-pipe__tool" aria-hidden="true"><img src="assets/ui/icons/kubernetes.svg" alt="" /></span><span className="ui-pipe__nm">Deploy</span></span><code className="ui-pipe__cmd">helm upgrade</code><span className="ui-pipe__time" data-time="14s">Queued</span><span className="ui-pipe__bar"><i></i></span></li>
                </ol>
                <div className="ui-pipe__log" aria-hidden="true">
                  <span className="ui-pipe__line" data-step="checkout"><b>$</b>git fetch --depth 1 origin main</span>
                  <span className="ui-pipe__line" data-step="checkout">HEAD is now at 7c2e91b</span>
                  <span className="ui-pipe__line" data-step="install"><b>$</b>go mod download</span>
                  <span className="ui-pipe__line" data-step="install">all modules verified</span>
                  <span className="ui-pipe__line is-on" data-step="test"><b>$</b>go test ./... -cover</span>
                  <span className="ui-pipe__line is-on" data-step="test">ok  inspection  coverage: 84.2%</span>
                  <span className="ui-pipe__line is-on" data-step="test">ok  signature   coverage: 81.7%</span>
                  <span className="ui-pipe__line" data-step="build"><b>$</b>docker build -t api:7c2e91b .</span>
                  <span className="ui-pipe__line" data-step="build">#6 [3/5] RUN go build ./cmd/api</span>
                  <span className="ui-pipe__line" data-step="deploy"><b>$</b>helm upgrade api ./chart</span>
                  <span className="ui-pipe__line" data-step="deploy">deployment/api rolled out to 3 pods</span>
                </div>
              </div>
            </div></div>
            <div className="ly-float">
              <div className="ly-float__row"><span className="ly-live">In production</span><span>GCP</span></div>
              <div className="ly-float__title">80%+ test coverage on every release</div>
            </div>
          </div>
        </div></div>
      </section>
  );
}

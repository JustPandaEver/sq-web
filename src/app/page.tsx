import React from 'react';

export default function Home() {
  return (
    <div>
      {/* ── Navbar ─────────────────────────────────── */}
      <nav className="navbar">
        <div className="nav-brand">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-brand-icon">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
          </svg>
          Squads<span>.id</span>
        </div>
        <div className="nav-links">
          <a href="#about"        className="nav-link">About</a>
          <a href="#capabilities" className="nav-link">Capabilities</a>
          <a href="#canton"       className="nav-link">Canton Only</a>
          <a href="#connect"      className="nav-link">Contact</a>
        </div>
      </nav>

      <main>
        {/* ── Hero ─────────────────────────────────── */}
        <section className="hero">
          <div className="badge">Pioneering the Canton Network</div>

          <h1 className="hero-title">
            Your Gateway to the<br />Canton Ecosystem
          </h1>

          <p className="hero-subtitle">
            Squads.id is the premier wallet provider built exclusively for the Canton Network — delivering fast, seamless, and secure digital asset management.
          </p>

          <div className="cta-group">
            <a href="#connect" className="btn btn-primary">
              Join Waitlist
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
              </svg>
            </a>
            <a href="#about" className="btn btn-secondary">Learn More</a>
          </div>
        </section>

        <div className="section-divider" />

        {/* ── About ────────────────────────────────── */}
        <section id="about" className="section">
          <p className="section-label">About Squads.id</p>
          <h2 className="section-title">Seamless Experience.<br />Ultimate Security.</h2>

          <div className="grid-2">
            <div>
              <div className="quote-block">
                "I trust Squads so I don't have to worry about the safety of my assets — every transaction, perfectly secured."
              </div>
              <div className="text-content">
                <p>
                  Squads.id is the foundational secure wallet for the incoming Canton Network, bringing unparalleled ease-of-use and natively integrated self-custody to your daily operations.
                </p>
                <p>
                  Not just another wallet. A complete gateway to Canton — deeply ingrained in the ecosystem, providing robust and uncompromised security from day one.
                </p>
              </div>
            </div>

            <div className="step-list">
              <div className="step-item">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Store Assets</h3>
                  <p>Securely hold and manage your Canton Network assets with full self-custody.</p>
                </div>
              </div>
              <div className="step-item">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Explore Canton</h3>
                  <p>Browse and interact with the growing ecosystem of Canton-native apps and protocols.</p>
                </div>
              </div>
              <div className="step-item">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Connect dApps</h3>
                  <p>Seamlessly authenticate and transact with any dApp on the Canton Network.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ── Capabilities ─────────────────────────── */}
        <section id="capabilities" className="section">
          <p className="section-label">Capabilities</p>
          <h2 className="section-title">What we offer.</h2>
          <p className="section-subtitle">
            We are building the ultimate wallet standard for Canton. Full feature details will be revealed at launch.
          </p>

          <div className="coming-soon-banner">
            <h3>To Be Unveiled</h3>
            <p>
              The full suite of wallet capabilities and Canton Network integration features is actively in development. Stay tuned — announcements are coming closer to mainnet launch.
            </p>
          </div>
        </section>

        <div className="section-divider" />

        {/* ── Canton Exclusive ─────────────────────── */}
        <section id="canton" className="section">
          <p className="section-label">Why Canton Only</p>
          <div className="exclusive-panel">
            <div>
              <h2>Canton Network<br />Exclusive.</h2>
              <p>
                There are many generic wallets out there. Very few are deeply integrated into a single ecosystem's core architecture from the ground up. That's what Squads.id brings to Canton — native, robust, and relentlessly focused.
              </p>
            </div>
            <div className="exclusive-stats">
              <div className="stat-item">
                <div className="stat-icon">🔒</div>
                <div>
                  <strong>Native Security</strong>
                  <span>Built from the ground up for Canton's architecture — no compromises.</span>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">🌐</div>
                <div>
                  <strong>Deep Integration</strong>
                  <span>First-class support for all Canton-native dApps from day one.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Footer ───────────────────────────────── */}
        <footer id="connect" className="footer">
          <div className="footer-inner">
            <div>
              <div className="footer-brand">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-brand-icon">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
            </svg>
            Squads<span>.id</span>
          </div>
              <p className="footer-tagline">
                The premier wallet provider for the Canton Network. Launching soon.
              </p>
              <a href="mailto:support@squads.id" className="footer-email-link">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                support@squads.id
              </a>
            </div>

            <div className="footer-right">
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Be first to know when we launch.
              </p>
              <div className="waitlist-form">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="waitlist-input"
                />
                <button className="btn btn-primary" style={{ padding: '0.75rem 1.25rem', whiteSpace: 'nowrap' }}>
                  Notify Me
                </button>
              </div>
            </div>
          </div>

          <div className="footer-cr">
            <span>© {new Date().getFullYear()} Squads.id — Canton Network</span>
            <span>All rights reserved.</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

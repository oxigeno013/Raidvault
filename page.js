
export default function Home() {
  return (
    <main className="main">
      <div className="glow"></div>

      <header className="header">
        <h1>RAIDVAULT</h1>
        <nav>
          <a href="#">Features</a>
          <a href="#">Security</a>
          <a href="#">AI</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <div>
          <span className="badge">Advanced AI Infrastructure</span>
          <h2>
            Secure.<br />
            Intelligent.<br />
            <span>RaidVault.</span>
          </h2>

          <p>
            Enterprise-grade AI automation platform designed for futuristic
            operations and intelligent workflows.
          </p>

          <div className="buttons">
            <button className="primary">Get Started</button>
            <button className="secondary">View Demo</button>
          </div>
        </div>

        <div className="panel">
          <h3>AI Core Status</h3>

          <div className="card">Threat Analysis</div>
          <div className="card">Neural Automation</div>
          <div className="card">Vault Encryption</div>
          <div className="card">Live Monitoring</div>

          <div className="shield">
            Quantum Shield Active
          </div>
        </div>
      </section>
    </main>
  );
}

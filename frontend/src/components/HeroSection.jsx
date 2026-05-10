function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-bg-pattern"></div>

      <div className="hero-content">
        <span className="hero-label">
          AI + NLP + Machine Learning
        </span>

        <h1>
          Intelligent Spam Detection
          <br />
          for <span>Safer Communication</span>
        </h1>

        <p>
          A machine learning-based system that analyzes text messages,
          identifies spam patterns and supports safer digital communication.
        </p>

        <div className="hero-actions">
          <a href="#predict" className="primary-link">
            Start Prediction
          </a>

          <a href="#analytics" className="secondary-link">
            View Analytics
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-ring ring-one"></div>
        <div className="visual-ring ring-two"></div>
        <div className="visual-ring ring-three"></div>

        <div className="glow-platform"></div>

        <div className="shield-visual">
          <div className="shield-inner">
            <div className="mail-icon"></div>
            <div className="check-icon">✓</div>
          </div>
        </div>

        <div className="feature-card feature-card-one">
          <div className="feature-icon purple">N</div>
          <div>
            <h3>NLP Processing</h3>
            <p>Text Understanding</p>
          </div>
        </div>

        <div className="feature-card feature-card-two">
          <div className="feature-icon green">M</div>
          <div>
            <h3>ML Classification</h3>
            <p>Smart Detection</p>
          </div>
        </div>

        <div className="feature-card feature-card-three">
          <div className="feature-icon amber">R</div>
          <div>
            <h3>Real-time Analysis</h3>
            <p>Instant Results</p>
          </div>
        </div>

        <div className="feature-card feature-card-four">
          <div className="feature-icon blue">S</div>
          <div>
            <h3>Secure & Private</h3>
            <p>Local Processing</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
function HeroSection() {
  return (
    <section className="landing-hero">
      <div className="landing-pattern"></div>

      <div className="landing-inner">
        <div className="landing-copy">
          <span className="landing-badge">
            AI + NLP + Machine Learning
          </span>

          <h1>
            Intelligent Spam Detection
            <br />
            for <span>Safer Communication</span>
          </h1>

          <p>
            A machine learning-based system that analyzes text messages,
            identifies spam patterns and supports safer digital communication
            with real-time classification.
          </p>

          <div className="landing-actions">
            <a href="#predict" className="landing-primary">
              Start Prediction
            </a>

            <a href="#analytics" className="landing-secondary">
              View Analytics
            </a>
          </div>
        </div>

        <div className="landing-visual">
          <div className="hologram-ring ring-small"></div>
          <div className="hologram-ring ring-medium"></div>
          <div className="hologram-ring ring-large"></div>

          <div className="hologram-base"></div>

          <div className="shield-object">
            <div className="shield-mail">
              <span></span>
            </div>

            <div className="shield-check">
              ✓
            </div>
          </div>

          <div className="floating-info floating-top-left">
            <div className="floating-icon violet">N</div>

            <div>
              <h3>NLP Processing</h3>
              <p>Text Understanding</p>
            </div>
          </div>

          <div className="floating-info floating-top-right">
            <div className="floating-icon green">M</div>

            <div>
              <h3>ML Classification</h3>
              <p>Smart Detection</p>
            </div>
          </div>

          <div className="floating-info floating-bottom-left">
            <div className="floating-icon orange">R</div>

            <div>
              <h3>Real-time Analysis</h3>
              <p>Instant Results</p>
            </div>
          </div>

          <div className="floating-info floating-bottom-right">
            <div className="floating-icon cyan">S</div>

            <div>
              <h3>Secure & Private</h3>
              <p>Local Processing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
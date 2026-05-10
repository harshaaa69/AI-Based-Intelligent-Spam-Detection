function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-label">AI + NLP + Machine Learning</span>

        <h1>AI-Based Intelligent Spam Detection</h1>

        <p>
          A full-stack spam classification system that analyzes text messages,
          predicts spam content, stores prediction history, and displays model
          performance through a professional analytics dashboard.
        </p>

        <div className="hero-actions">
          <a href="#predict" className="primary-link">
            Start Prediction
          </a>

          <a href="#model" className="secondary-link">
            View Model Metrics
          </a>
        </div>
      </div>

      <div className="hero-panel">
        <div className="panel-card">
          <span>Best Model</span>
          <strong>Auto Selected</strong>
        </div>

        <div className="panel-card">
          <span>Dataset</span>
          <strong>SMS Spam Collection</strong>
        </div>

        <div className="panel-card">
          <span>Backend</span>
          <strong>FastAPI + SQLite</strong>
        </div>

        <div className="panel-card">
          <span>Frontend</span>
          <strong>React + Vite</strong>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <div className="brand-mark">AI</div>

        <div>
          <h3>Spam Detection</h3>
          <p>ML Powered Classification</p>
        </div>
      </div>

      <nav className="navbar-links">
        <a href="#predict">Predict</a>
        <a href="#analytics">Analytics</a>
        <a href="#model">Model</a>
        <a href="#history">History</a>
      </nav>
    </header>
  )
}

export default Navbar
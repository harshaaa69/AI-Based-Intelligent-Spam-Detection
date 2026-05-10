function ModelPerformance({ metrics }) {
  if (!metrics) {
    return null
  }

  return (
    <div className="dashboard-card">
      <div className="metrics-grid">
        <div className="stat-card">
          <span>Best Model</span>
          <strong>{metrics.best_model}</strong>
        </div>

        <div className="stat-card">
          <span>Best F1 Score</span>
          <strong>{metrics.best_f1_score}</strong>
        </div>

        <div className="stat-card">
          <span>Total Dataset Records</span>
          <strong>{metrics.total_records}</strong>
        </div>

        <div className="stat-card">
          <span>Training Records</span>
          <strong>{metrics.training_records}</strong>
        </div>
      </div>

      <div className="table-card">
        <h3>Model Comparison</h3>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Model</th>
                <th>Accuracy</th>
                <th>Precision</th>
                <th>Recall</th>
                <th>F1 Score</th>
              </tr>
            </thead>

            <tbody>
              {metrics.results.map((item) => (
                <tr key={item.model}>
                  <td>{item.model}</td>
                  <td>{item.accuracy}</td>
                  <td>{item.precision}</td>
                  <td>{item.recall}</td>
                  <td>{item.f1_score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="confusion-section">
        <h3>Confusion Matrix</h3>

        <div className="confusion-grid">
          <div className="stat-card">
            <span>True Positive</span>
            <strong>{metrics.confusion_matrix.true_positive}</strong>
          </div>

          <div className="stat-card">
            <span>False Negative</span>
            <strong>{metrics.confusion_matrix.false_negative}</strong>
          </div>

          <div className="stat-card">
            <span>False Positive</span>
            <strong>{metrics.confusion_matrix.false_positive}</strong>
          </div>

          <div className="stat-card">
            <span>True Negative</span>
            <strong>{metrics.confusion_matrix.true_negative}</strong>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ModelPerformance
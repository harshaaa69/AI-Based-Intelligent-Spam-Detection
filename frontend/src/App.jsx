import { useEffect, useState } from "react"

import api from "./services/api"

import "./App.css"

function App() {
  const [message, setMessage] = useState("")
  const [prediction, setPrediction] = useState("")
  const [history, setHistory] = useState([])
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchHistory = async () => {
    try {
      const response = await api.get("/history")

      setHistory(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const fetchMetrics = async () => {
    try {
      const response = await api.get("/metrics")

      setMetrics(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const formatDateTime = (value) => {
    return new Date(value).toLocaleString()
  }

  useEffect(() => {
    fetchHistory()
    fetchMetrics()
  }, [])

  const handlePrediction = async () => {
    if (!message.trim()) {
      return
    }

    try {
      setLoading(true)

      const response = await api.post(
        "/predict",
        {
          message: message
        }
      )

      setPrediction(response.data.prediction)

      setMessage("")

      fetchHistory()
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const handleClearHistory = async () => {
    try {
      await api.delete("/history")

      setHistory([])
      setPrediction("")
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h1>AI-Based Intelligent Spam Detection</h1>

        <textarea
          placeholder="Enter your message"
          value={message}
          maxLength={300}
          onChange={(event) => setMessage(event.target.value)}
        />

        <div className="message-info">
          <span>{message.length}/300</span>
        </div>

        <button onClick={handlePrediction}>
          {loading ? "Checking..." : "Check Message"}
        </button>

        {prediction && (
          <div
            className={
              prediction === "spam"
                ? "result spam-result"
                : "result safe-result"
            }
          >
            <h2>{prediction}</h2>
          </div>
        )}

        {metrics && (
          <div className="metrics-section">
            <h3>Model Performance</h3>

            <div className="metrics-grid">
              <div className="metric-card">
                <h4>Best Model</h4>
                <p>{metrics.best_model}</p>
              </div>

              <div className="metric-card">
                <h4>Best F1 Score</h4>
                <p>{metrics.best_f1_score}</p>
              </div>

              <div className="metric-card">
                <h4>Total Records</h4>
                <p>{metrics.total_records}</p>
              </div>

              <div className="metric-card">
                <h4>Training Records</h4>
                <p>{metrics.training_records}</p>
              </div>
            </div>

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
        )}

        <div className="history-header">
          <h3>Prediction History</h3>

          {history.length > 0 && (
            <button
              className="clear-button"
              onClick={handleClearHistory}
            >
              Clear History
            </button>
          )}
        </div>

        <div className="history">
          {history.length === 0 ? (
            <div className="empty-history">
              No prediction history available
            </div>
          ) : (
            history.map((item) => (
              <div className="history-card" key={item.id}>
                <p>{item.message}</p>

                <div className="history-footer">
                  <span
                    className={
                      item.prediction === "spam"
                        ? "spam-badge"
                        : "safe-badge"
                    }
                  >
                    {item.prediction}
                  </span>

                  <small>{formatDateTime(item.created_at)}</small>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default App
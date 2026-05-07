import { useEffect, useState } from "react"
import axios from "axios"

import "./App.css"

function App() {
  const [message, setMessage] = useState("")
  const [prediction, setPrediction] = useState("")
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchHistory = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/history"
      )

      setHistory(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const formatDateTime = (value) => {
    return new Date(value).toLocaleString()
  }

  useEffect(() => {
    fetchHistory()
  }, [])

  const handlePrediction = async () => {
    if (!message.trim()) {
      return
    }

    try {
      setLoading(true)

      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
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
      await axios.delete(
        "http://127.0.0.1:8000/history"
      )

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
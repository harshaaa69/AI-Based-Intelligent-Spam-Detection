import { useState } from "react"

import api from "../services/api"

function PredictionBox({ onPredictionComplete }) {
  const [message, setMessage] = useState("")
  const [prediction, setPrediction] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handlePrediction = async () => {
    setError("")

    if (!message.trim()) {
      setError("Please enter a message before checking.")
      return
    }

    if (message.trim().length > 600) {
      setError("Message should not exceed 600 characters.")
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

      onPredictionComplete()
    } catch (error) {
      const errorMessage =
        error.response?.data?.detail ||
        "Something went wrong. Please try again."

      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="prediction-card">
      <div className="prediction-header">
        <div>
          <h3>Message Analyzer</h3>
          <p>Enter a message to classify it using the trained ML model.</p>
        </div>

        <span>Live Prediction</span>
      </div>

      <textarea
        placeholder="Type or paste your message here"
        value={message}
        maxLength={600}
        onChange={(event) => {
          setMessage(event.target.value)
          setError("")
        }}
      />

      <div className="message-info">
        <span>{message.length}/600 characters</span>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <button
        className="primary-button"
        onClick={handlePrediction}
        disabled={loading}
      >
        {loading ? "Analyzing Message..." : "Analyze Message"}
      </button>

      {prediction && (
        <div
          className={
            prediction === "spam"
              ? "result spam-result"
              : "result safe-result"
          }
        >
          <span>Prediction Result</span>
          <h2>{prediction}</h2>
        </div>
      )}
    </div>
  )
}

export default PredictionBox
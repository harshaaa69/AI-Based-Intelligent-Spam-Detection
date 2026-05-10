import { useEffect, useState } from "react"

import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts"

import { saveAs } from "file-saver"

import api from "./services/api"

import "./App.css"

function App() {
  const [message, setMessage] = useState("")
  const [prediction, setPrediction] = useState("")
  const [history, setHistory] = useState([])
  const [metrics, setMetrics] = useState(null)
  const [analytics, setAnalytics] = useState(null)
  const [searchText, setSearchText] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 5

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

  const fetchAnalytics = async () => {
    try {
      const response = await api.get("/analytics")
      setAnalytics(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const formatDateTime = (value) => {
    return new Date(value).toLocaleString()
  }

  const filteredHistory = history.filter((item) => {
    const matchesSearch = item.message
      .toLowerCase()
      .includes(searchText.toLowerCase())

    const matchesFilter =
      filterType === "all" || item.prediction === filterType

    return matchesSearch && matchesFilter
  })

  const totalPages = Math.ceil(filteredHistory.length / itemsPerPage)

  const startIndex = (currentPage - 1) * itemsPerPage

  const paginatedHistory = filteredHistory.slice(
    startIndex,
    startIndex + itemsPerPage
  )

  useEffect(() => {
    fetchHistory()
    fetchMetrics()
    fetchAnalytics()
  }, [])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchText, filterType])

  const handlePrediction = async () => {
    setError("")

    if (!message.trim()) {
      setError("Please enter a message before checking.")
      return
    }

    if (message.trim().length > 300) {
      setError("Message should not exceed 300 characters.")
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
      setCurrentPage(1)

      fetchHistory()
      fetchAnalytics()
    } catch (error) {
      const errorMessage =
        error.response?.data?.detail ||
        "Something went wrong. Please try again."

      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleClearHistory = async () => {
    try {
      await api.delete("/history")

      setHistory([])
      setPrediction("")
      setSearchText("")
      setFilterType("all")
      setCurrentPage(1)

      fetchAnalytics()
    } catch (error) {
      console.log(error)
    }
  }

  const handleExportCSV = () => {
    if (history.length === 0) {
      return
    }

    const headers = [
      "Message",
      "Prediction",
      "Date"
    ]

    const rows = history.map((item) => [
      `"${item.message.replace(/"/g, '""')}"`,
      item.prediction,
      formatDateTime(item.created_at)
    ])

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(","))
    ].join("\n")

    const blob = new Blob(
      [csvContent],
      {
        type: "text/csv;charset=utf-8;"
      }
    )

    saveAs(blob, "prediction_history.csv")
  }

  const pieData = analytics
    ? [
        {
          name: "Spam",
          value: analytics.spam_count
        },
        {
          name: "Safe",
          value: analytics.safe_count
        }
      ]
    : []

  const barData = analytics
    ? [
        {
          name: "Spam",
          value: analytics.spam_count
        },
        {
          name: "Safe",
          value: analytics.safe_count
        }
      ]
    : []

  const chartColors = ["#dc2626", "#16a34a"]

  return (
    <div className="container">
      <div className="card">
        <h1>AI-Based Intelligent Spam Detection</h1>

        <textarea
          placeholder="Enter your message"
          value={message}
          maxLength={300}
          onChange={(event) => {
            setMessage(event.target.value)
            setError("")
          }}
        />

        <div className="message-info">
          <span>{message.length}/300</span>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <button
          onClick={handlePrediction}
          disabled={loading}
        >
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

        {analytics && (
          <div className="analytics-section">
            <h3>Prediction Analytics</h3>

            <div className="analytics-grid">
              <div className="analytics-card">
                <h4>Total Predictions</h4>
                <p>{analytics.total_predictions}</p>
              </div>

              <div className="analytics-card">
                <h4>Spam Messages</h4>
                <p>{analytics.spam_count}</p>
              </div>

              <div className="analytics-card">
                <h4>Safe Messages</h4>
                <p>{analytics.safe_count}</p>
              </div>

              <div className="analytics-card">
                <h4>Spam Rate</h4>
                <p>{analytics.spam_percentage}%</p>
              </div>
            </div>

            <div className="charts-grid">
              <div className="chart-card">
                <h4>Spam vs Safe Distribution</h4>

                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      outerRadius={100}
                      label
                    >
                      {pieData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={chartColors[index % chartColors.length]}
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card">
                <h4>Prediction Comparison</h4>

                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={barData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />

                    <Bar dataKey="value">
                      {barData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={chartColors[index % chartColors.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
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

            <div className="confusion-section">
              <h3>Confusion Matrix</h3>

              <div className="confusion-grid">
                <div className="confusion-card">
                  <h4>True Positive</h4>
                  <p>{metrics.confusion_matrix.true_positive}</p>
                </div>

                <div className="confusion-card">
                  <h4>False Negative</h4>
                  <p>{metrics.confusion_matrix.false_negative}</p>
                </div>

                <div className="confusion-card">
                  <h4>False Positive</h4>
                  <p>{metrics.confusion_matrix.false_positive}</p>
                </div>

                <div className="confusion-card">
                  <h4>True Negative</h4>
                  <p>{metrics.confusion_matrix.true_negative}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="history-header">
          <h3>Prediction History</h3>

          <div className="history-buttons">
            {history.length > 0 && (
              <>
                <button
                  className="export-button"
                  onClick={handleExportCSV}
                >
                  Export CSV
                </button>

                <button
                  className="clear-button"
                  onClick={handleClearHistory}
                >
                  Clear History
                </button>
              </>
            )}
          </div>
        </div>

        <div className="history-controls">
          <input
            type="text"
            placeholder="Search prediction history"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />

          <select
            value={filterType}
            onChange={(event) => setFilterType(event.target.value)}
          >
            <option value="all">All</option>
            <option value="spam">Spam</option>
            <option value="not spam">Not Spam</option>
          </select>
        </div>

        <div className="history">
          {filteredHistory.length === 0 ? (
            <div className="empty-history">
              No prediction history available
            </div>
          ) : (
            paginatedHistory.map((item) => (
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

        {filteredHistory.length > 0 && (
          <div className="pagination">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="pagination-button"
            >
              Previous
            </button>

            <span className="page-info">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="pagination-button"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
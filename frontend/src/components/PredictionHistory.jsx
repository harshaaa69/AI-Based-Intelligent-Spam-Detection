import { useEffect, useState } from "react"

import { saveAs } from "file-saver"

import api from "../services/api"

function PredictionHistory({ history, onHistoryChange }) {
  const [searchText, setSearchText] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 5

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
    setCurrentPage(1)
  }, [searchText, filterType])

  const handleClearHistory = async () => {
    try {
      await api.delete("/history")

      setSearchText("")
      setFilterType("all")
      setCurrentPage(1)

      onHistoryChange()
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

  return (
    <div className="dashboard-card">
      <div className="history-topbar">
        <div>
          <h3>Stored Prediction Records</h3>
          <p>
            Manage saved prediction results from the SQLite database.
          </p>
        </div>

        {history.length > 0 && (
          <div className="history-buttons">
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
          </div>
        )}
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
          <option value="all">All Records</option>
          <option value="spam">Spam Only</option>
          <option value="not spam">Not Spam Only</option>
        </select>
      </div>

      <div className="history-list">
        {filteredHistory.length === 0 ? (
          <div className="empty-history">
            No prediction history available
          </div>
        ) : (
          paginatedHistory.map((item) => (
            <div className="history-item" key={item.id}>
              <div>
                <p>{item.message}</p>
                <small>{formatDateTime(item.created_at)}</small>
              </div>

              <span
                className={
                  item.prediction === "spam"
                    ? "spam-badge"
                    : "safe-badge"
                }
              >
                {item.prediction}
              </span>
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
  )
}

export default PredictionHistory
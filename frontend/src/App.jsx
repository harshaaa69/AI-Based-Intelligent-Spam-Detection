import { useEffect, useState } from "react"

import AnalyticsDashboard from "./components/AnalyticsDashboard"
import Footer from "./components/Footer"
import HeroSection from "./components/HeroSection"
import HowItWorks from "./components/HowItWorks"
import ModelPerformance from "./components/ModelPerformance"
import Navbar from "./components/Navbar"
import PredictionBox from "./components/PredictionBox"
import PredictionHistory from "./components/PredictionHistory"
import api from "./services/api"

import "./App.css"

function App() {
  const [history, setHistory] = useState([])
  const [metrics, setMetrics] = useState(null)
  const [analytics, setAnalytics] = useState(null)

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

  const refreshDashboard = () => {
    fetchHistory()
    fetchAnalytics()
  }

  useEffect(() => {
    fetchHistory()
    fetchMetrics()
    fetchAnalytics()
  }, [])

  return (
    <div className="app">
      <Navbar />

      <main>
        <HeroSection />

        <HowItWorks />

        <section className="section" id="predict">
          <div className="section-heading">
            <span>Prediction Engine</span>

            <h2>Message Classification</h2>

            <p>
              Enter any message and let the trained machine learning model
              analyze whether the content is spam or not spam.
            </p>
          </div>

          <PredictionBox
            onPredictionComplete={refreshDashboard}
          />
        </section>

        <section
          className="section section-soft"
          id="analytics"
        >
          <div className="section-heading">
            <span>Analytics Dashboard</span>

            <h2>Prediction Insights</h2>

            <p>
              Monitor prediction trends, spam distribution,
              and message classification statistics through
              real-time visual analytics.
            </p>
          </div>

          <AnalyticsDashboard analytics={analytics} />
        </section>

        <section className="section" id="model">
          <div className="section-heading">
            <span>Model Evaluation</span>

            <h2>Machine Learning Performance</h2>

            <p>
              Compare trained models using evaluation metrics
              such as accuracy, precision, recall, F1 score,
              and confusion matrix values.
            </p>
          </div>

          <ModelPerformance metrics={metrics} />
        </section>

        <section
          className="section section-soft"
          id="history"
        >
          <div className="section-heading">
            <span>Stored Records</span>

            <h2>Prediction History</h2>

            <p>
              Search, filter, manage, and export stored
              prediction records maintained within the
              SQLite database.
            </p>
          </div>

          <PredictionHistory
            history={history}
            onHistoryChange={refreshDashboard}
          />
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default App
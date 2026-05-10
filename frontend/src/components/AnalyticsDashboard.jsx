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

function AnalyticsDashboard({ analytics }) {
  if (!analytics) {
    return null
  }

  const chartColors = ["#dc2626", "#16a34a"]

  const predictionData = [
    {
      name: "Spam",
      value: analytics.spam_count
    },
    {
      name: "Not Spam",
      value: analytics.safe_count
    }
  ]

  return (
    <div className="dashboard-card">
      <div className="analytics-grid">
        <div className="stat-card">
          <span>Total Predictions</span>
          <strong>{analytics.total_predictions}</strong>
        </div>

        <div className="stat-card">
          <span>Spam Messages</span>
          <strong>{analytics.spam_count}</strong>
        </div>

        <div className="stat-card">
          <span>Safe Messages</span>
          <strong>{analytics.safe_count}</strong>
        </div>

        <div className="stat-card">
          <span>Spam Rate</span>
          <strong>{analytics.spam_percentage}%</strong>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Spam vs Safe Distribution</h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={predictionData}
                dataKey="value"
                outerRadius={100}
                label
              >
                {predictionData.map((item, index) => (
                  <Cell
                    key={item.name}
                    fill={chartColors[index % chartColors.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Prediction Comparison</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={predictionData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />

              <Bar dataKey="value">
                {predictionData.map((item, index) => (
                  <Cell
                    key={item.name}
                    fill={chartColors[index % chartColors.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsDashboard
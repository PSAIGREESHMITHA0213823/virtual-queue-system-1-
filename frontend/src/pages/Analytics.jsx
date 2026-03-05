// Analytics.jsx
import { useEffect, useState } from "react";
import API from "../services/api";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA336A"];

export default function Analytics() {
  const [analytics, setAnalytics] = useState({
    byServiceType: [],
    byStatus: [],
  });
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const res = await API.get("/analytics"); // <-- Make sure backend route exists
      // Ensure numbers for counts
      const byServiceType = res.data.byServiceType.map((item) => ({
        ...item,
        count: parseInt(item.count, 10),
      }));
      const byStatus = res.data.byStatus.map((item) => ({
        ...item,
        count: parseInt(item.count, 10),
      }));
      setAnalytics({ byServiceType, byStatus });
      setLoading(false);
    } catch (err) {
      console.error("Fetch Analytics Error:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading) return <p>Loading analytics...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ textAlign: "center" }}>Queue Analytics</h2>

      <div style={{ display: "flex", gap: 50, padding: 20, flexWrap: "wrap" }}>
        {/* Pie Chart: Tokens by Service Type */}
        <div>
          <h3>Tokens by Service Type</h3>
          {analytics.byServiceType.length > 0 ? (
            <PieChart width={300} height={300}>
              <Pie
                data={analytics.byServiceType}
                dataKey="count"
                nameKey="service_type"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {analytics.byServiceType.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          ) : (
            <p>No service type data available</p>
          )}
        </div>

        {/* Bar Chart: Tokens by Status */}
        <div>
          <h3>Tokens by Status</h3>
          {analytics.byStatus.length > 0 ? (
            <BarChart
              width={400}
              height={300}
              data={analytics.byStatus}
              margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="status" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#8884d8" />
            </BarChart>
          ) : (
            <p>No status data available</p>
          )}
        </div>
      </div>
    </div>
  );
}
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "../../components/buttonui";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/Cardui";
import {
  BarChart,
  Bar,
  Tooltip,
  Legend,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const Summary = () => {
  const { fileId } = useParams();
  const navigate = useNavigate();

  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `http://localhost:5000/api/files/summary/${fileId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
          }
        );

        if (res.data.error) {
          setError(res.data.error);
          setLoading(false);
          return;
        }

        setSummary(res.data);
        console.log(res.data);
      } catch (err) {
        console.error("Error fetching summary:", err);
        setError("⚠️ Failed to fetch dataset summary.");
      } finally {
        setLoading(false);
      }
    };

    if (fileId) fetchSummary();
  }, [fileId]);

  if (!fileId)
    return (
      <p className="p-6 text-primary">
        Oops! There is no file selected for summary.
      </p>
    );
  if (loading) return <p className="p-6 text-primary">Loading summary...</p>;
  if (error) return <p className="p-6 text-primary">{error}</p>;

  const { basic_info, column_overview, data_quality, quick_visualization } =
    summary;

  // Transform data for horizontal bar chart showing missing percentages
  const missingValuesData = Object.entries(quick_visualization.missing_values)
    .map(([name, value]) => ({
      name,
      value: parseFloat(value.toFixed(2)),
      fill: value > 0 ? "#ef4444" : "#22c55e", // red if missing, green if none
    }))
    .sort((a, b) => b.value - a.value); // Sort by highest missing values first

  const barData = Object.entries(quick_visualization.data_types).map(
    ([dtype, count]) => ({
      name: dtype,
      value: count,
    })
  );

  return (
    <div className="p-6 space-y-8 bg-white text-gray-900">
      <h2 className="text-xl font-bold mb-4">📊 Dataset Summary</h2>

      {/* Section 1: Basic Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {Object.entries(basic_info).map(([key, value], idx) => (
          <Card
            key={idx}
            className="rounded-xl shadow-sm bg-white text-gray-900 border border-gray-200 p-2"
          >
            <CardHeader className="p-2">
              <CardTitle className="text-xs sm:text-sm text-orange-500">
                {key.replace("_", " ")}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-2">
              <p className="text-sm sm:text-base font-semibold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Section 2: Column Overview */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Column Overview</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 text-xs sm:text-sm">
            <thead className="bg-white text-gray-900 border border-gray-200">
              <tr>
                <th className="p-2 border border-gray-200">Name</th>
                <th className="p-2 border border-gray-200">Type</th>
                <th className="p-2 border border-gray-200">Missing %</th>
                <th className="p-2 border border-gray-200">Unique Count</th>
              </tr>
            </thead>
            <tbody>
              {column_overview.map((col, idx) => (
                <tr
                  key={idx}
                  className="bg-white text-gray-700 border border-gray-200 hover:bg-orange-50 transition"
                >
                  <td className="p-2 border border-gray-200">{col.name}</td>
                  <td className="p-2 border border-gray-200">{col.dtype}</td>
                  <td className="p-2 border border-gray-200">
                    {col.missing_percent.toFixed(2)}%
                  </td>
                  <td className="p-2 border border-gray-200">{col.unique_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 3: Data Quality */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Card className="rounded-xl shadow-sm bg-white text-gray-900 border border-gray-200">
          <CardHeader className="p-2">
            <CardTitle className="text-xs text-orange-500">
              Missing Overall (%)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-2">
            <p className="text-base font-semibold">
              {data_quality.missing_overall.toFixed(2)}%
            </p>
          </CardContent>
        </Card>
        <Card className="rounded-xl shadow-sm bg-white text-gray-900 border border-gray-200">
          <CardHeader className="p-2">
            <CardTitle className="text-xs text-orange-500">
              Duplicate Rows
            </CardTitle>
          </CardHeader>
          <CardContent className="p-2">
            <p className="text-base font-semibold">
              {data_quality.duplicate_rows}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Section 4: Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bar Chart - Data Types */}
        <Card className="rounded-xl shadow-sm bg-white text-gray-900 border border-gray-200">
          <CardHeader className="p-2">
            <CardTitle className="text-sm text-gray-900">
              Data Types Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="h-56 sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#4b4a48" />
                <YAxis stroke="#4b4a48" />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#f97316" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Horizontal Bar Chart - Missing Values */}
        <Card className="rounded-xl shadow-sm bg-white text-gray-900 border border-gray-200">
          <CardHeader className="p-2">
            <CardTitle className="text-sm text-gray-900">
              Missing Values per Column (%)
            </CardTitle>
          </CardHeader>
          <CardContent className="h-56 sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={missingValuesData} 
                layout="vertical"
                margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" stroke="#4b4a48" />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  stroke="#4b4a48" 
                  width={90}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip 
                  formatter={(value) => `${value}%`}
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Bar 
                  dataKey="value" 
                  radius={[0, 8, 8, 0]}
                >
                  {missingValuesData.map((entry, index) => (
                    <Bar key={`bar-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex flex-wrap gap-4">
        <Button
          className="border border-gray-200 text-gray-900 bg-transparent 
                     hover:bg-orange-500 hover:text-white px-6 py-2 rounded-lg transition-all"
          onClick={() => navigate("/dashboard/upload")}
        >
          Back to Upload
        </Button>

        <Button
          className="border border-white text-white bg-orange-500 
                     hover:bg-orange-600 hover:text-white px-6 py-2 rounded-lg transition-all"
          onClick={() => navigate(`/dashboard/cleaning/${fileId}`)}
        >
          Move to Data Cleaning
        </Button>
      </div>
    </div>
  );
};

export default Summary;
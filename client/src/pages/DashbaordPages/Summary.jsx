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
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  XAxis,
  YAxis,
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
      } catch (err) {
        console.error("Error fetching summary:", err);
        setError("⚠️ Failed to fetch dataset summary.");
      } finally {
        setLoading(false);
      }
    };

    if (fileId) fetchSummary();
  }, [fileId]);
  if (!fileId) return <p className="p-6 text-red-500 ">Oops ! There is no file selected for summary.</p>
  if (loading) return <p className="p-6">Loading summary...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  const { basic_info, column_overview, data_quality, quick_visualization } =
    summary;

  // Pie chart from missing values
  const pieData = Object.entries(quick_visualization.missing_values).map(
    ([name, value]) => ({
      name,
      value,
      color: value > 0 ? "#ef4444" : "#22c55e", // red if missing > 0 else green
    })
  );

  // Bar chart from data types
  const barData = Object.entries(quick_visualization.data_types).map(
    ([dtype, count]) => ({
      name: dtype,
      value: count,
    })
  );

  // Custom Pie Label
  const renderCustomLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.6;
    const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
    const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor="middle"
        dominantBaseline="central"
        className="text-xs sm:text-sm"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="p-6 space-y-8">
      <h2 className="text-xl font-bold mb-4">📊 Dataset Summary</h2>

      {/* Section 1: Basic Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {Object.entries(basic_info).map(([key, value], idx) => (
          <Card
            key={idx}
            className="rounded-xl shadow bg-gray-900 text-white p-2"
          >
            <CardHeader className="p-2">
              <CardTitle className="text-xs sm:text-sm text-gray-400">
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
        <table className="w-full border-collapse border border-gray-700 text-xs sm:text-sm">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="p-2 border border-gray-700">Name</th>
              <th className="p-2 border border-gray-700">Type</th>
              <th className="p-2 border border-gray-700">Missing %</th>
              <th className="p-2 border border-gray-700">Unique Count</th>
            </tr>
          </thead>
          <tbody>
            {column_overview.map((col, idx) => (
              <tr key={idx} className="bg-gray-900 text-gray-200">
                <td className="p-2 border border-gray-700">{col.name}</td>
                <td className="p-2 border border-gray-700">{col.dtype}</td>
                <td className="p-2 border border-gray-700">
                  {col.missing_percent.toFixed(2)}%
                </td>
                <td className="p-2 border border-gray-700">
                  {col.unique_count}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Section 3: Data Quality */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold mb-2">Data Quality Checks</h3>
        <Card className="rounded-xl shadow bg-gray-900 text-white">
          <CardHeader className="p-2">
            <CardTitle className="text-xs text-gray-400">
              Missing Overall (%)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-2">
            <p className="text-base font-semibold">
              {data_quality.missing_overall.toFixed(2)}%
            </p>
          </CardContent>
        </Card>
        <Card className="rounded-xl shadow bg-gray-900 text-white">
          <CardHeader className="p-2">
            <CardTitle className="text-xs text-gray-400">Duplicate Rows</CardTitle>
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
        {/* Bar Chart (Data Types) */}
        <Card className="rounded-xl shadow bg-gray-900 text-white">
          <CardHeader className="p-2">
            <CardTitle className="text-sm">Data Types Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-56 sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis dataKey="name" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart (Missing Values) */}
        <Card className="rounded-xl shadow bg-gray-900 text-white">
          <CardHeader className="p-2">
            <CardTitle className="text-sm">Missing Values per Column</CardTitle>
          </CardHeader>
          <CardContent className="h-56 sm:h-64 text-sm">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius="80%"
                  label={renderCustomLabel}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Back button */}
      <div className="mt-6 flex flex-wrap gap-4">
        {/* Back Button */}
        <Button
          className="border border-white text-white bg-transparent 
                 hover:bg-white hover:text-darkblue px-6 py-2 rounded-lg transition-all"
          onClick={() => navigate("/dashboard/upload")}
        >
          Back to Upload
        </Button>

        {/* Move to Cleaning Button */}
        <Button
          className="border border-blue-400 text-blue-400 bg-transparent 
                 hover:bg-blue-500 hover:text-white px-6 py-2 rounded-lg transition-all"
          onClick={() => navigate(`/dashboard/missing/${fileId}`)}
        >
          Move to Data Cleaning
        </Button>
      </div>
    </div>
  );
};

export default Summary;

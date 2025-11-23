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

  const pieData = Object.entries(quick_visualization.missing_values).map(
    ([name, value]) => ({
      name,
      value,
      color: value > 0 ? "#ef4444" : "#22c55e", // red/green for missing values
    })
  );

  const barData = Object.entries(quick_visualization.data_types).map(
    ([dtype, count]) => ({
      name: dtype,
      value: count,
    })
  );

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
        fill="#4b4a48"
        textAnchor="middle"
        dominantBaseline="central"
        className="text-xs sm:text-sm"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="p-6 space-y-8 bg-lightBg text-primary">
      <h2 className="text-xl font-bold mb-4">📊 Dataset Summary</h2>

      {/* Section 1: Basic Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {Object.entries(basic_info).map(([key, value], idx) => (
          <Card
            key={idx}
            className="rounded-xl shadow bg-lightBg text-primary border border-borderLight p-2"
          >
            <CardHeader className="p-2">
              <CardTitle className="text-xs sm:text-sm text-primaryHover">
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
        <table className="w-full border-collapse border border-borderLight text-xs sm:text-sm">
          <thead className="bg-lightBg text-primary border border-borderLight">
            <tr>
              <th className="p-2 border border-borderLight">Name</th>
              <th className="p-2 border border-borderLight">Type</th>
              <th className="p-2 border border-borderLight">Missing %</th>
              <th className="p-2 border border-borderLight">Unique Count</th>
            </tr>
          </thead>
          <tbody>
            {column_overview.map((col, idx) => (
              <tr
                key={idx}
                className="bg-lightBg text-primaryHover border border-borderLight"
              >
                <td className="p-2 border border-borderLight">{col.name}</td>
                <td className="p-2 border border-borderLight">{col.dtype}</td>
                <td className="p-2 border border-borderLight">
                  {col.missing_percent.toFixed(2)}%
                </td>
                <td className="p-2 border border-borderLight">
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
        <Card className="rounded-xl shadow bg-lightBg text-primary border border-borderLight">
          <CardHeader className="p-2">
            <CardTitle className="text-xs text-primaryHover">
              Missing Overall (%)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-2">
            <p className="text-base font-semibold">
              {data_quality.missing_overall.toFixed(2)}%
            </p>
          </CardContent>
        </Card>
        <Card className="rounded-xl shadow bg-lightBg text-primary border border-borderLight">
          <CardHeader className="p-2">
            <CardTitle className="text-xs text-primaryHover">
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
        {/* Bar Chart */}
        <Card className="rounded-xl shadow bg-lightBg text-primary border border-borderLight">
          <CardHeader className="p-2">
            <CardTitle className="text-sm text-primary">
              Data Types Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="h-56 sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis dataKey="name" stroke="#4b4a48" />
                <YAxis stroke="#4b4a48" />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#4b4a48" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart */}
        <Card className="rounded-xl shadow bg-lightBg text-primary border border-borderLight">
          <CardHeader className="p-2">
            <CardTitle className="text-sm text-primary">
              Missing Values per Column
            </CardTitle>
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

      {/* Buttons */}
      <div className="mt-6 flex flex-wrap gap-4">
        <Button
          className="border border-borderLight text-primary bg-transparent 
                     hover:bg-primary hover:text-lightBg px-6 py-2 rounded-lg transition-all"
          onClick={() => navigate("/dashboard/upload")}
        >
          Back to Upload
        </Button>

        <Button
          className="border border-white text-white bg-primary 
                     hover:bg-primaryHover hover:text-lightBg px-6 py-2 rounded-lg transition-all"
          onClick={() => navigate(`/dashboard/cleaning/${fileId}`)}
        >
          Move to Data Cleaning
        </Button>
      </div>
    </div>
  );
};

export default Summary;

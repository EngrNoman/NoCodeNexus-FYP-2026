import React from "react";
import { useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();

  // Dummy Data
  const basicInfo = [
    { label: "File Name", value: "dataset.csv" },
    { label: "File Size", value: "2.3 MB" },
    { label: "Rows", value: 1245 },
    { label: "Columns", value: 12 },
  ];

  const columnOverview = [
    { name: "Column A", type: "Numeric", missing: 2, unique: 15 },
    { name: "Column B", type: "Categorical", missing: 0, unique: 5 },
    { name: "Column C", type: "Text", missing: 12, unique: 110 },
  ];

  const extendedOverview = [
    { name: "Column D", type: "Numeric", mean: 5.6, std: 1.2, missing: 3 },
    { name: "Column E", type: "Categorical", unique: 8, missing: 1 },
    { name: "Column F", type: "Boolean", unique: 2, missing: 0 },
  ];

  const dataQuality = [
    { label: "Missing Values", value: "15" },
    { label: "Outliers Detected", value: "7" },
  ];

  const barData = [
    { name: "A", value: 400 },
    { name: "B", value: 300 },
    { name: "C", value: 200 },
    { name: "D", value: 100 },
  ];

  const pieData = [
    { name: "Valid", value: 85, color: "#22c55e" },
    { name: "Missing", value: 10, color: "#eab308" },
    { name: "Outliers", value: 5, color: "#ef4444" },
  ];

  // Custom Pie Label
  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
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
      <h2 className="text-3xl font-bold mb-4">Dataset Summary</h2>

      {/* Section 1: Basic Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {basicInfo.map((item, idx) => (
          <Card key={idx} className="rounded-xl shadow bg-gray-900 text-white p-2">
            <CardHeader className="p-2">
              <CardTitle className="text-xs sm:text-sm text-gray-400">
                {item.label}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-2">
              <p className="text-sm sm:text-base font-semibold">{item.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Section 2 & 3: Overview Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Column Overview */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Column Overview</h3>
          <table className="w-full border-collapse border border-gray-700 text-xs sm:text-sm">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="p-2 border border-gray-700">Name</th>
                <th className="p-2 border border-gray-700">Type</th>
                <th className="p-2 border border-gray-700">Missing</th>
                <th className="p-2 border border-gray-700">Unique</th>
              </tr>
            </thead>
            <tbody>
              {columnOverview.map((col, idx) => (
                <tr key={idx} className="bg-gray-900 text-gray-200">
                  <td className="p-2 border border-gray-700">{col.name}</td>
                  <td className="p-2 border border-gray-700">{col.type}</td>
                  <td className="p-2 border border-gray-700">{col.missing}</td>
                  <td className="p-2 border border-gray-700">{col.unique}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Extended Overview */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Extended Overview</h3>
          <table className="w-full border-collapse border border-gray-700 text-xs sm:text-sm">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="p-2 border border-gray-700">Name</th>
                <th className="p-2 border border-gray-700">Type</th>
                <th className="p-2 border border-gray-700">Mean</th>
                <th className="p-2 border border-gray-700">Std</th>
                <th className="p-2 border border-gray-700">Missing</th>
              </tr>
            </thead>
            <tbody>
              {extendedOverview.map((col, idx) => (
                <tr key={idx} className="bg-gray-900 text-gray-200">
                  <td className="p-2 border border-gray-700">{col.name}</td>
                  <td className="p-2 border border-gray-700">{col.type}</td>
                  <td className="p-2 border border-gray-700">{col.mean || "-"}</td>
                  <td className="p-2 border border-gray-700">{col.std || "-"}</td>
                  <td className="p-2 border border-gray-700">{col.missing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 4 & 5: Data Quality + Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Data Quality */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold mb-2">Data Quality Checks</h3>
          {dataQuality.map((item, idx) => (
            <Card key={idx} className="rounded-xl shadow bg-gray-900 text-white">
              <CardHeader className="p-2">
                <CardTitle className="text-xs text-gray-400">
                  {item.label}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-2">
                <p className="text-base font-semibold">{item.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Bar Chart */}
          <Card className="rounded-xl shadow bg-gray-900 text-white">
            <CardHeader className="p-2">
              <CardTitle className="text-sm">Bar Chart</CardTitle>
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

          {/* Pie Chart */}
          <Card className="rounded-xl shadow bg-gray-900 text-white">
            <CardHeader className="p-2">
              <CardTitle className="text-sm">Pie Chart</CardTitle>
            </CardHeader>
            <CardContent className="h-56 sm:h-64">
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
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Back button */}
      <div className="mt-6">
        <Button
          className="border border-white text-white bg-transparent 
                 hover:bg-white hover:text-darkblue px-6 py-2 rounded-lg transition-all"
          onClick={() => navigate("/dashboard/upload")}
        >
          Back to Upload
        </Button>
      </div>
    </div>
  );
};

export default Summary;

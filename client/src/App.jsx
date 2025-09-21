import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./layout/Layout";

// Website pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/Signup";
import Upload from "./pages/DashbaordPages/Upload";
import Preview from "./pages/DashbaordPages/Preview";
import Summary from "./pages/DashbaordPages/Summary";

const router = createBrowserRouter([
  // 🌐 Website routes (no sidebar/layout here)
  { path: "/", element: <Home /> },
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <SignUp /> },

  // 🛠 Tool / Dashboard routes (wrapped with Layout)
  {
    path: "/dashboard",
    element: <Layout />,
    children: [
      // 🏠 Default dashboard landing page
      { index: true, element: <h1 className="title">Dashboard</h1> },

      // 📂 Data Upload
      { path: "dashboard/upload", element: <Upload /> },
      { path: "dashboard/preview", element: <Preview /> },
      { path: "dashboard/preview/:fileId", element: <Preview /> },
      { path: "dashboard/summary", element: <Summary /> },

      // 🧹 Data Cleaning
      {
        path: "dashboard/missing",
        element: <h1 className="title">Missing</h1>,
      },
      {
        path: "dashboard/outliers",
        element: <h1 className="title">Outliers</h1>,
      },
      {
        path: "dashboard/encoding",
        element: <h1 className="title">Encoding</h1>,
      },

      // 📊 Data Analysis
      {
        path: "dashboard/visualization",
        element: <h1 className="title">Visualization</h1>,
      },
      { path: "dashboard/stats", element: <h1 className="title">Stats</h1> },
      {
        path: "dashboard/reports",
        element: <h1 className="title">Reports</h1>,
      },

      // 🤖 Machine Learning
      { path: "dashboard/models", element: <h1 className="title">Models</h1> },
      {
        path: "dashboard/training",
        element: <h1 className="title">Training</h1>,
      },
      {
        path: "dashboard/results",
        element: <h1 className="title">Results</h1>,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;

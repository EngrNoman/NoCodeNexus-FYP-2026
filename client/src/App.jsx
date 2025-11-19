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
import Dashboard from "./pages/DashbaordPages/Dashboard";
import Cleaning from "./pages/DashbaordPages/Cleaning";

const router = createBrowserRouter([
  // 🌐 Website routes
  { path: "/", element: <Home /> },
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <SignUp /> },

  // 🛠 Dashboard routes
  {
    path: "/dashboard",
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard/> },

      // 📂 Data Upload
      { path: "upload", element: <Upload /> },
      { path: "preview", element: <Preview /> },
      { path: "preview/:fileId", element: <Preview /> },
      { path: "summary", element: <Summary /> },
      { path: "summary/:fileId", element: <Summary /> },

      // 🧹 Data Cleaning
      { path: "cleaning/:fileId", element: <Cleaning/> },
      { path: "outliers", element: <h1 className="title">Outliers</h1> },
      { path: "encoding", element: <h1 className="title">Encoding</h1> },

      // 📊 Data Analysis
      { path: "visualization", element: <h1 className="title">Visualization</h1> },
      { path: "stats", element: <h1 className="title">Stats</h1> },
      { path: "reports", element: <h1 className="title">Reports</h1> },

      // 🤖 Machine Learning
      { path: "models", element: <h1 className="title">Models</h1> },
      { path: "training", element: <h1 className="title">Training</h1> },
      { path: "results", element: <h1 className="title">Results</h1> },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;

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
import FeatureEngineering from "./pages/DashbaordPages/FeatureEngineering";
import PCA from "./pages/DashbaordPages/PCA";

// Toastify
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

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
      { index: true, element: <Dashboard /> },

      // 📂 Data Upload
      { path: "upload", element: <Upload /> },
      { path: "preview", element: <Preview /> },
      { path: "preview/:fileId", element: <Preview /> },
      { path: "summary", element: <Summary /> },
      { path: "summary/:fileId", element: <Summary /> },

      // 🧹 Data Cleaning
      { path: "cleaning", element: <Cleaning /> },
      { path: "cleaning/:fileId", element: <Cleaning /> },

      // 🔧 Feature Engineering
      { path: "feature-engineering", element: <FeatureEngineering /> },
      { path: "feature-engineering/:fileId", element: <FeatureEngineering /> },

      // 📊 Data Analysis
      { path: "pca", element: <PCA /> },
      { path: "pca/:fileId", element: <PCA /> },
      { path: "Ml-models", element: <h1 className="title">ML Models</h1> },
      { path: "results", element: <h1 className="title">Results</h1> },
    ],
  },
]);

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
      {/* Global Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  );
};

export default App;
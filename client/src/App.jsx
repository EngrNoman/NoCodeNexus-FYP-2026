import React from "react";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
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
import Download from "./pages/DashbaordPages/Download";

// FileGuard Component
import { FileGuard } from "./components/FileGuard";

// Toastify
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ContactUs from "./components/landingpage/Contactus";
import FAQ from "./components/landingpage/FQA";
import About from "./components/landingpage/About";

const router = createBrowserRouter([
  // 🌐 Website routes
  { path: "/", element: <Home /> },
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <SignUp /> },
  { path: "/contactUs", element: <ContactUs /> },
  { path: "/about", element: <About /> },
  { path: "/fqa", element: <FAQ /> },

  // 🛠 Dashboard routes
  {
    path: "/dashboard",
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },

      // 📂 Data Upload (no fileId required)
      { path: "upload", element: <Upload /> },

      // Pages that require fileId
      {
        path: "preview/:fileId",
        element: (
          <FileGuard>
            <Preview />
          </FileGuard>
        ),
      },
      {
        path: "summary/:fileId",
        element: (
          <FileGuard>
            <Summary />
          </FileGuard>
        ),
      },
      {
        path: "cleaning/:fileId",
        element: (
          <FileGuard>
            <Cleaning />
          </FileGuard>
        ),
      },
      {
        path: "feature-engineering/:fileId",
        element: (
          <FileGuard>
            <FeatureEngineering />
          </FileGuard>
        ),
      },
      {
        path: "pca/:fileId",
        element: (
          <FileGuard>
            <PCA />
          </FileGuard>
        ),
      },
      {
        path: "download/:fileId",
        element: (
          <FileGuard>
            <Download />
          </FileGuard>
        ),
      },

      // Fallback routes without fileId - redirect to upload
      { path: "preview", element: <Navigate to="/dashboard/upload" replace /> },
      { path: "summary", element: <Navigate to="/dashboard/upload" replace /> },
      { path: "cleaning", element: <Navigate to="/dashboard/upload" replace /> },
      { path: "feature-engineering", element: <Navigate to="/dashboard/upload" replace /> },
      { path: "pca", element: <Navigate to="/dashboard/upload" replace /> },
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
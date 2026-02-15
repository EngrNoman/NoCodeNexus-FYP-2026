// components/FileGuard.jsx
import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';

export const FileGuard = ({ children }) => {
  const { fileId } = useParams();

  if (!fileId) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
        <AlertCircle className="w-16 h-16 text-yellow-500 mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          No File Selected
        </h2>
        <p className="text-gray-600 text-center mb-6">
          You haven't selected any file. Please upload or select a file first.
        </p>
        <Navigate to="/dashboard/upload" replace />
      </div>
    );
  }

  return children;
};
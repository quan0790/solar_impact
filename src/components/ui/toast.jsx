// src/components/ui/toast.jsx
import React from "react";

// Toast container
export const ToastProvider = ({ children }) => (
  <div className="fixed bottom-5 right-5 z-50">{children}</div>
);

// Toast viewport
export const ToastViewport = ({ children }) => <div>{children}</div>;

// Individual Toast
export const Toast = ({ children, className }) => (
  <div className={`bg-white p-4 rounded shadow-md mb-2 ${className}`}>
    {children}
  </div>
);

// Toast content
export const ToastTitle = ({ children }) => (
  <div className="font-bold">{children}</div>
);

export const ToastDescription = ({ children }) => (
  <div className="text-sm text-gray-600">{children}</div>
);

// Close button
export const ToastClose = ({ onClick }) => (
  <button
    onClick={onClick}
    className="ml-2 text-gray-500 hover:text-gray-700"
  >
    ✕
  </button>
);

// src/components/ui/use-toast.js
import { useState, useCallback } from "react";

export function useToast() {
  const [toasts, setToasts] = useState([]);

  // Add a new toast
  const addToast = useCallback((toast) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, open: true, ...toast }]);

    // Auto dismiss after 3s
    setTimeout(() => dismiss(id), toast.duration || 3000);
  }, []);

  // Dismiss a toast
  const dismiss = useCallback((id) => {
    setToasts((prev) =>
      prev.map((toast) =>
        toast.id === id ? { ...toast, open: false } : toast
      )
    );
    // Remove after animation (optional, 300ms)
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 300);
  }, []);

  return { toasts, addToast, dismiss };
}

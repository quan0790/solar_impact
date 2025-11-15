import * as React from "react";
import { useTheme } from "next-themes";
import { Toaster as SonnerToaster, toast as sonnerToast } from "sonner";

const Toaster = (props) => {
  const { theme = "system" } = useTheme();

  return (
    <SonnerToaster
      theme={theme} // apply current theme
      className="toaster group"
      toastOptions={{
        className: "rounded-md border p-3 shadow-lg",
      }}
      {...props}
    />
  );
};

export { Toaster, sonnerToast as toast };

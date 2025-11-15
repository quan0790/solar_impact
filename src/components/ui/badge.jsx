import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Define badge variants using cva
const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none",
  {
    variants: {
      variant: {
        default: "bg-gray-100 text-gray-800 border-gray-200",
        destructive: "bg-red-100 text-red-800 border-red-200",
        outline: "border border-gray-300 text-gray-700",
        success: "bg-green-100 text-green-800 border-green-200",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
        lg: "px-4 py-1.5 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

// Badge component
const Badge = ({ className, variant, size, ...props }) => {
  return <div className={cn(badgeVariants({ variant, size }), className)} {...props} />;
};

export { Badge, badgeVariants };

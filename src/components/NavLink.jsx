import { forwardRef } from "react";
import { NavLink as RouterNavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const NavLink = forwardRef(
  ({ className, activeClassName, pendingClassName, ...props }, ref) => {
    return (
      <RouterNavLink
        ref={ref}
        {...props}
        className={({ isActive, isPending }) =>
          cn(
            className,
            isActive ? activeClassName : "",
            isPending ? pendingClassName : ""
          )
        }
      />
    );
  }
);

NavLink.displayName = "NavLink";

export { NavLink };

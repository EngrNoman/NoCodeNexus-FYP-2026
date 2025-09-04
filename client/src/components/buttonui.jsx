import * as React from "react";
import { cn } from "../utils/cn";

export const Button = React.forwardRef(
  (
    { className, variant = "default", size = "default", ...props },
    ref
  ) => {
    const base =
      "inline-flex items-center justify-center rounded-xl font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
      default: "bg-black text-white hover:bg-black/90",
      outline:
        "bg-white border border-neutral-300 text-black hover:bg-neutral-100",
    };

    const sizes = {
      default: "px-4 py-2 text-sm",
      sm: "px-3 py-1.5 text-sm",
      lg: "px-5 py-3 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

import * as React from "react";
import { cn } from "../utils/cn"; // helper for merging classNames

export function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-borderLight bg-lightBg text-black shadow-md backdrop-blur-sm transition duration-300 hover:border-primary/60",
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }) {
  return (
    <div
      className={cn(
        "p-5 border-b border-borderLight text-lg font-semibold text-black",
        className
      )}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }) {
  return (
    <div
      className={cn(
        "p-6 text-gray-800/90 leading-relaxed",
        className
      )}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }) {
  return (
    <h3
      className={cn(
        "text-lg font-semibold leading-none tracking-tight text-black",
        className
      )}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }) {
  return (
    <p
      className={cn("text-sm text-gray-700", className)}
      {...props}
    />
  );
}

export function CardFooter({ className, ...props }) {
  return (
    <div
      className={cn(
        "p-4 border-t border-borderLight flex items-center justify-end gap-2",
        className
      )}
      {...props}
    />
  );
}

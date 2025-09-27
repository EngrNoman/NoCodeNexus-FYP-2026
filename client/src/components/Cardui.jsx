import * as React from "react";
import { cn } from "../utils/cn"; // helper for merging classNames

export function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/20 bg-transparent text-white shadow-lg backdrop-blur-sm transition duration-300 hover:border-blue-400/60",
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
        "p-5 border-b border-white/20 text-lg font-semibold text-white",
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
        "p-6 text-white/90 leading-relaxed",
        className
      )}
      {...props}
    />
  );
}
export function CardTitle({ className, ...props }) {
  return (
    <h3
      className={cn("text-lg font-semibold leading-none tracking-tight text-white", className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }) {
  return (
    <p
      className={cn("text-sm text-white/70", className)}
      {...props}
    />
  );
}


export function CardFooter({ className, ...props }) {
  return (
    <div
      className={cn(
        "p-4 border-t border-white/20 flex items-center justify-end gap-2",
        className
      )}
      {...props}
    />
  );
}

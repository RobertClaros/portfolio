"use client";

import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "primary" | "secondary" | "success";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  size = "md",
  className,
}: BadgeProps) {
  const baseClasses = "inline-flex items-center rounded-full font-medium";

  const variants = {
    default: "bg-muted text-muted-foreground border border-border",
    primary: "bg-violet-600/10 dark:bg-violet-600/20 text-violet-700 dark:text-violet-400 border border-violet-600/20 dark:border-violet-600/30",
    secondary: "bg-muted text-muted-foreground",
    success: "bg-emerald-600/10 dark:bg-emerald-600/20 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20 dark:border-emerald-600/30",
  };

  const sizes = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
  };

  return (
    <span
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  );
}

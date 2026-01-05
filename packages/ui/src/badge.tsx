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
    default: "bg-gray-800 text-gray-300 border border-gray-700",
    primary: "bg-blue-600/20 text-blue-400 border border-blue-600/30",
    secondary: "bg-gray-700/50 text-gray-300",
    success: "bg-emerald-600/20 text-emerald-400 border border-emerald-600/30",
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

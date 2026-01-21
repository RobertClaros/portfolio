"use client";

import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-card/50 dark:bg-zinc-900/50 border border-border rounded-lg p-6 backdrop-blur-sm transition-all duration-300 hover:border-violet-600/30 hover:shadow-lg hover:shadow-violet-500/10 ${className}`}
    >
      {children}
    </div>
  );
}

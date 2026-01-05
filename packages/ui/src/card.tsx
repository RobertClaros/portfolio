"use client";

import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-gray-900/50 border border-gray-800/50 rounded-lg p-6 backdrop-blur-sm transition-all duration-300 hover:border-violet-600/30 hover:shadow-lg hover:shadow-violet-500/10 ${className}`}
    >
      {children}
    </div>
  );
}

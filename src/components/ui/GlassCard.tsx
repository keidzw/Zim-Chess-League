import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
  id?: string;
  key?: React.Key;
}

export default function GlassCard({
  children,
  className = "",
  onClick,
  hoverable = false,
  id,
}: GlassCardProps) {
  const baseClasses =
    "backdrop-blur-xl backdrop-saturate-150 rounded-2xl border border-white/10 dark:border-white/5 shadow-lg overflow-hidden";
  const hoverClasses = hoverable
    ? "transition-all duration-300 hover:scale-[1.01] hover:border-white/20 dark:hover:border-white/10 hover:shadow-xl hover:bg-white/5 cursor-pointer"
    : "";

  return (
    <div
      id={id}
      onClick={onClick}
      className={`${baseClasses} ${hoverClasses} bg-white/5 dark:bg-black/40 text-gray-800 dark:text-gray-100 ${className}`}
    >
      {children}
    </div>
  );
}

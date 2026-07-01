import React from "react";

interface ShimmerProps {
  className?: string;
}

export function Shimmer({ className = "" }: ShimmerProps) {
  return (
    <div
      className={`animate-pulse bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-neutral-800 dark:via-neutral-700 dark:to-neutral-800 rounded-lg ${className}`}
    />
  );
}

export function TableShimmer() {
  return (
    <div className="space-y-4 w-full">
      <div className="flex space-x-4">
        <Shimmer className="h-8 w-12" />
        <Shimmer className="h-8 flex-1" />
        <Shimmer className="h-8 w-16" />
        <Shimmer className="h-8 w-16" />
        <Shimmer className="h-8 w-16" />
      </div>
      {[...Array(6)].map((_, i) => (
        <div key={i} className="flex space-x-4 items-center py-2 border-b border-white/5">
          <Shimmer className="h-6 w-8" />
          <Shimmer className="h-6 w-10 rounded-full" />
          <Shimmer className="h-6 flex-1" />
          <Shimmer className="h-6 w-12" />
          <Shimmer className="h-6 w-12" />
          <Shimmer className="h-6 w-12" />
        </div>
      ))}
    </div>
  );
}

export function MatchShimmer() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="p-5 rounded-2xl border border-white/5 bg-white/5 space-y-4 animate-pulse">
          <div className="flex justify-between">
            <Shimmer className="h-4 w-24" />
            <Shimmer className="h-4 w-16" />
          </div>
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Shimmer className="h-10 w-10 rounded-full" />
              <Shimmer className="h-5 w-24" />
            </div>
            <Shimmer className="h-8 w-12" />
            <div className="flex items-center space-x-3">
              <Shimmer className="h-5 w-24" />
              <Shimmer className="h-10 w-10 rounded-full" />
            </div>
          </div>
          <div className="flex justify-between pt-2 border-t border-white/5">
            <Shimmer className="h-4 w-32" />
            <Shimmer className="h-4 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProfileShimmer() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6">
        <Shimmer className="h-24 w-24 rounded-full" />
        <div className="space-y-2 flex-1">
          <Shimmer className="h-8 w-48" />
          <Shimmer className="h-4 w-32" />
          <Shimmer className="h-4 w-64" />
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
            <Shimmer className="h-4 w-16" />
            <Shimmer className="h-8 w-24" />
          </div>
        ))}
      </div>
      <div className="space-y-4">
        <Shimmer className="h-6 w-32" />
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex justify-between items-center py-2">
            <Shimmer className="h-5 w-40" />
            <Shimmer className="h-5 w-20" />
          </div>
        ))}
      </div>
    </div>
  );
}

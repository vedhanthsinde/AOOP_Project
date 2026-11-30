import React from 'react';

export const LoadingSkeleton = ({ className = 'h-6 w-full', rounded = 'rounded-lg' }) => {
  return (
    <div
      className={`animate-pulse bg-slate-200 dark:bg-slate-700/60 ${rounded} ${className}`}
    />
  );
};

export const DashboardSkeleton = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <LoadingSkeleton className="h-52 w-full md:col-span-1 rounded-2xl" />
        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          <LoadingSkeleton className="h-24 rounded-xl" />
          <LoadingSkeleton className="h-24 rounded-xl" />
          <LoadingSkeleton className="h-24 rounded-xl" />
          <LoadingSkeleton className="h-24 rounded-xl" />
        </div>
      </div>
      <LoadingSkeleton className="h-80 w-full rounded-2xl" />
      <LoadingSkeleton className="h-64 w-full rounded-2xl" />
    </div>
  );
};

import React from "react";

const SkeletonCard = ({ count = 4 }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="animate-pulse rounded-3xl bg-slate-900/80 p-6 shadow-lg shadow-slate-950/40">
          <div className="h-4 w-24 rounded-full bg-slate-700" />
          <div className="mt-6 h-32 rounded-3xl bg-slate-800" />
          <div className="mt-6 h-4 w-3/4 rounded-full bg-slate-700" />
          <div className="mt-2 h-4 w-1/2 rounded-full bg-slate-700" />
        </div>
      ))}
    </div>
  );
};

export default SkeletonCard;

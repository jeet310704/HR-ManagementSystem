import React from "react";

const EmptyState = ({ title, description }) => {
  return (
    <div className="rounded-3xl border border-dashed border-slate-700/80 bg-slate-950/80 p-10 text-center text-slate-300 shadow-inner shadow-slate-950/20">
      <p className="text-sm uppercase tracking-[0.24em] text-blue-300">Nothing to show yet</p>
      <h2 className="mt-4 text-2xl font-semibold text-white">{title}</h2>
      <p className="mt-3 max-w-xl mx-auto text-sm leading-7 text-slate-400">{description}</p>
    </div>
  );
};

export default EmptyState;

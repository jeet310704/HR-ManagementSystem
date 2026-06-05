import React from "react";
import { Link } from "react-router-dom";

const colorPalettes = [
  { bg: "from-violet-500/15 to-purple-600/8", icon: "text-violet-400", border: "border-violet-500/20", glow: "hover:shadow-violet-500/20" },
  { bg: "from-rose-500/15 to-pink-600/8", icon: "text-rose-400", border: "border-rose-500/20", glow: "hover:shadow-rose-500/20" },
  { bg: "from-amber-500/15 to-orange-600/8", icon: "text-amber-400", border: "border-amber-500/20", glow: "hover:shadow-amber-500/20" },
  { bg: "from-sky-500/15 to-cyan-600/8", icon: "text-sky-400", border: "border-sky-500/20", glow: "hover:shadow-sky-500/20" },
  { bg: "from-emerald-500/15 to-teal-600/8", icon: "text-emerald-400", border: "border-emerald-500/20", glow: "hover:shadow-emerald-500/20" },
  { bg: "from-indigo-500/15 to-blue-600/8", icon: "text-indigo-400", border: "border-indigo-500/20", glow: "hover:shadow-indigo-500/20" },
];

let cardIndex = 0;

const SummaryCard = ({ to, logo: Logo, number, text, colorIndex }) => {
  const palette = colorPalettes[(colorIndex ?? 0) % colorPalettes.length];

  return (
    <Link to={to} className="block h-full">
      <div className={`group relative flex flex-col gap-3 h-full px-5 py-5 rounded-2xl border ${palette.border} bg-gradient-to-br ${palette.bg} backdrop-blur-sm card-hover overflow-hidden hover:shadow-xl ${palette.glow} transition-all duration-300`}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/2 to-transparent pointer-events-none" />
        <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/8 border border-white/10 ${palette.icon} group-hover:scale-110 transition-transform duration-300`}>
          <Logo className="h-5 w-5" />
        </div>
        <div>
          <h5 className="text-2xl font-bold text-white">{number}</h5>
          <p className="mt-0.5 text-sm text-slate-400">{text}</p>
        </div>
      </div>
    </Link>
  );
};

export default SummaryCard;

import { Sparkles } from "lucide-react";
import React from "react";

const LoadingScreen = ({ message }) => {
  return (
    <div className="fixed inset-0 bg-[#020617]/95 backdrop-blur-sm flex flex-col items-center justify-center z-50">
      <div className="relative">
        {/* Spinning ring */}
        <div className="w-16 h-16 rounded-full border-2 border-violet-500/20 border-t-violet-500 animate-spin" />
        {/* Inner icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="h-6 w-6 text-violet-400 animate-pulse" />
        </div>
      </div>
      <p className="mt-5 text-sm text-slate-400 animate-pulse">
        {message || "Loading..."}
      </p>
    </div>
  );
};

export default LoadingScreen;

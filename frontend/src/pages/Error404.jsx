import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Home, ArrowLeft, Sparkles } from "lucide-react";

const Error404 = () => {
  return (
    <div className="relative min-h-screen bg-[#020617] flex flex-col items-center justify-center px-6 text-center overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 space-y-6 animate-fade-in-up max-w-md">
        <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-violet-500/15 border border-violet-500/30 mx-auto mb-2">
          <Sparkles className="h-10 w-10 text-violet-400" />
        </div>

        <div>
          <h1 className="text-8xl font-black text-gradient mb-2">404</h1>
          <h2 className="text-2xl font-bold text-white mb-3">Page not found</h2>
          <p className="text-slate-400">
            The page you're looking for has drifted into the void. Let's get you back on track.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link to="/">
            <Button className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 border-0">
              <Home className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="outline" className="border-white/20 bg-white/5 hover:bg-white/10 text-white">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Sign In
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Error404;

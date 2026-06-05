import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  ShieldCheck, Clock, ClipboardList, Sparkles,
  ArrowRight, Users, TrendingUp, Zap, Star,
  ChevronRight, Globe, Lock, BarChart3, Brain,
} from "lucide-react";
import ParticleBackground from "@/components/ui/ParticleBackground";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const featureCards = [
  {
    title: "Smart HR Workflows",
    description: "Create approval flows, onboarding tasks, and people processes with intelligent visibility.",
    icon: ShieldCheck,
    color: "from-violet-500/20 to-purple-600/10",
    glow: "rgba(124,58,237,0.4)",
  },
  {
    title: "Attendance & Payroll",
    description: "Track employee time, leave balances, and payroll status from a unified dashboard.",
    icon: Clock,
    color: "from-sky-500/20 to-cyan-600/10",
    glow: "rgba(56,189,248,0.4)",
  },
  {
    title: "Recruitment + Performance",
    description: "Manage job postings, talent pipelines, and performance reviews in one platform.",
    icon: ClipboardList,
    color: "from-emerald-500/20 to-teal-600/10",
    glow: "rgba(16,185,129,0.4)",
  },
  {
    title: "AI Employee Insights",
    description: "Surface trends, risk signals, and productivity patterns with modern HR analytics.",
    icon: Brain,
    color: "from-rose-500/20 to-pink-600/10",
    glow: "rgba(244,63,94,0.4)",
  },
];

const demoAccounts = [
  {
    role: "Admin",
    email: "admin@example.com",
    password: "Admin@123",
    highlights: ["Full HR dashboard", "Executive access"],
    color: "from-violet-500 to-purple-600",
    badge: "All Access",
  },
  {
    role: "HR Manager",
    email: "hr@example.com",
    password: "HrUser@123",
    highlights: ["Team management", "Payroll workflows"],
    color: "from-sky-400 to-cyan-500",
    badge: "Manager",
  },
  {
    role: "Employee",
    email: "employee@example.com",
    password: "EmpUser@123",
    highlights: ["Self-service portal", "Leave requests"],
    color: "from-emerald-400 to-teal-500",
    badge: "Employee",
  },
];

const stats = [
  { value: 500, suffix: "+", label: "Companies Trust Us" },
  { value: 98, suffix: "%", label: "User Satisfaction" },
  { value: 50000, suffix: "+", label: "Employees Managed" },
  { value: 99, suffix: ".9%", label: "Uptime SLA" },
];

const TypewriterText = ({ texts }) => {
  const [displayed, setDisplayed] = useState("");
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIdx];
    let timeout;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), 60);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), 35);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setTextIdx((i) => (i + 1) % texts.length);
    }

    setDisplayed(current.substring(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, textIdx, texts]);

  return (
    <span className="text-gradient">
      {displayed}
      <span className="inline-block w-0.5 h-[0.9em] bg-violet-400 ml-1 align-middle animate-pulse" />
    </span>
  );
};

const Landing = () => {
  const heroRef = useRef(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="relative min-h-screen bg-[#020617] text-white overflow-hidden">
      <ParticleBackground />

      {/* Ambient orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[120px] animate-blob" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[100px] animate-blob" style={{ animationDelay: "4s" }} />
        <div className="absolute top-[40%] left-[50%] w-[400px] h-[400px] rounded-full bg-indigo-500/8 blur-[100px] animate-blob" style={{ animationDelay: "2s" }} />
      </div>

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16 border-b border-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-3 animate-fade-in-left">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center animate-glow-pulse">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">HRMS<span className="text-gradient">Pro</span></span>
        </div>
        <div className="flex items-center gap-3 animate-fade-in-right">
          <Link to="/jobs">
            <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white hidden sm:flex">
              Browse Jobs
            </Button>
          </Link>
          <Link to="/login">
            <Button size="sm" className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 border-0 shadow-lg shadow-violet-900/30">
              Sign In <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative z-10 px-6 pt-16 pb-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          {/* Badge */}
          <div className="flex justify-center mb-8 animate-fade-in-down">
            <span className="inline-flex items-center gap-2 rounded-full bg-violet-500/10 border border-violet-500/30 px-4 py-1.5 text-sm font-medium text-violet-300">
              <span className="live-dot scale-75" />
              Next-Gen HR Platform — Now Live
            </span>
          </div>

          <div className="text-center space-y-6 animate-fade-in-up">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              <span className="text-white">The Future of</span>
              <br />
              <TypewriterText texts={["HR Management", "Team Analytics", "Smart Payroll", "AI Insights"]} />
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-slate-400 leading-relaxed animate-fade-in-up delay-200">
              A <span className="text-white font-semibold">full-stack HR powerhouse</span> with real-time attendance, AI-driven insights, automated payroll, and a recruiting engine that just works.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-fade-in-up delay-300">
              <Link to="/login">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 border-0 shadow-2xl shadow-violet-900/40 text-base px-8 glow-primary-hover">
                  Launch Dashboard
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/jobs">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/20 bg-white/5 hover:bg-white/10 text-white text-base px-8">
                  <Globe className="mr-2 h-5 w-5" />
                  Browse Jobs
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats Row */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in-up delay-400">
            {stats.map((stat, i) => (
              <div key={stat.label} className={`text-center p-6 rounded-2xl border border-white/8 bg-white/3 backdrop-blur-sm card-hover delay-${(i + 1) * 100}`}>
                <div className="text-3xl sm:text-4xl font-bold text-white mb-1">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="relative z-10 px-6 pb-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="relative animate-fade-in-up delay-200">
            {/* Glow behind card */}
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-violet-600/20 via-transparent to-cyan-400/15 blur-3xl scale-110" />

            <div className="relative glass-card overflow-hidden rounded-[2rem] border border-white/10 p-8 shadow-2xl shadow-slate-950/60">
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Dashboard Preview</p>
                  <h2 className="mt-2 text-3xl font-bold text-white">HR Command Center</h2>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5">
                  <span className="live-dot scale-75" />
                  <span className="text-xs uppercase tracking-widest text-emerald-300 font-medium">Live Demo</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Attendance", value: "85%", sub: "Today", color: "from-violet-500/20 to-purple-600/10", progress: 85 },
                  { label: "Pending Leaves", value: "12", sub: "Awaiting approval", color: "from-amber-500/20 to-orange-600/10" },
                  { label: "Open Roles", value: "7", sub: "124 applications", color: "from-sky-500/20 to-cyan-600/10" },
                  { label: "AI Risk Level", value: "Low", sub: "Trend: Stable", color: "from-emerald-500/20 to-teal-600/10" },
                ].map((item, i) => (
                  <div key={item.label} className={`rounded-2xl bg-gradient-to-br ${item.color} border border-white/10 p-5 animate-scale-in delay-${(i + 1) * 100}`}>
                    <p className="text-xs text-slate-400 uppercase tracking-wider">{item.label}</p>
                    <p className="mt-3 text-3xl font-bold text-white">{item.value}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.sub}</p>
                    {item.progress && (
                      <div className="mt-3 h-1.5 rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                          style={{ width: `${item.progress}%`, transition: "width 1.5s ease" }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 border-t border-white/8 px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="inline-block rounded-full bg-violet-500/10 border border-violet-500/20 px-4 py-1.5 text-sm text-violet-300 mb-4">
              Platform Features
            </span>
            <h2 className="text-4xl font-bold text-white">Everything your HR team needs</h2>
            <p className="mt-4 max-w-2xl mx-auto text-slate-400 text-lg">
              Powerful, integrated tools for every stage of the employee lifecycle.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featureCards.map((item, i) => (
              <div
                key={item.title}
                className={`group relative rounded-2xl border border-white/10 bg-slate-950/80 p-6 overflow-hidden card-hover animate-fade-in-up delay-${(i + 1) * 100}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/8 border border-white/10 mb-5 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
                  <p className="text-sm leading-7 text-slate-400">{item.description}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ChevronRight className="h-3 w-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Access Section */}
      <section className="relative z-10 border-t border-white/8 px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 text-sm text-amber-300 mb-4">
              <Lock className="h-4 w-4" />
              Demo Access — No Setup Required
            </div>
            <h2 className="text-4xl font-bold text-white">Try it right now</h2>
            <p className="mt-3 text-slate-400">Pick a role and explore the full platform instantly.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {demoAccounts.map((account, i) => (
              <div
                key={account.role}
                className={`group relative rounded-2xl border border-white/10 bg-slate-950/80 p-6 overflow-hidden card-hover animate-fade-in-up delay-${(i + 1) * 200}`}
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r opacity-80 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundImage: `linear-gradient(to right, ${account.color.includes("violet") ? "#7c3aed, #9333ea" : account.color.includes("sky") ? "#38bdf8, #22d3ee" : "#34d399, #14b8a6"})` }}
                />
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold bg-gradient-to-r ${account.color} text-white mb-2`}>
                      {account.badge}
                    </span>
                    <h3 className="text-lg font-bold text-white">{account.role}</h3>
                  </div>
                  <Users className="h-8 w-8 text-slate-600 group-hover:text-slate-400 transition-colors" />
                </div>
                <div className="space-y-2 mb-4">
                  <div className="rounded-xl bg-white/5 border border-white/8 p-3">
                    <p className="text-xs text-slate-500 mb-1">Email</p>
                    <p className="text-sm font-mono text-slate-200">{account.email}</p>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/8 p-3">
                    <p className="text-xs text-slate-500 mb-1">Password</p>
                    <p className="text-sm font-mono text-slate-200">{account.password}</p>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {account.highlights.map((text) => (
                    <li key={text} className="flex items-center gap-2 text-sm text-slate-400">
                      <div className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${account.color}`} />
                      {text}
                    </li>
                  ))}
                </ul>
                <Link to="/login" className="mt-5 block">
                  <Button className={`w-full bg-gradient-to-r ${account.color} hover:opacity-90 border-0 text-white`} size="sm">
                    Login as {account.role} <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 border-t border-white/8 px-6 py-20 sm:px-10 lg:px-16 text-center">
        <div className="mx-auto max-w-3xl animate-fade-in-up">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to revolutionize your HR?
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Join thousands of companies already using HRMSPro to manage their teams better.
          </p>
          <Link to="/register">
            <Button size="lg" className="bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 border-0 text-white text-base px-10 shadow-2xl shadow-violet-900/40 glow-primary-hover">
              <Zap className="mr-2 h-5 w-5" />
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/8 px-6 py-8 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-300">HRMSPro</span>
          </div>
          <p className="text-xs text-slate-500">Built with React 19 + Node.js + PostgreSQL + AI</p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <Link to="/jobs" className="hover:text-slate-300 transition-colors">Jobs</Link>
            <Link to="/login" className="hover:text-slate-300 transition-colors">Login</Link>
            <Link to="/register" className="hover:text-slate-300 transition-colors">Register</Link>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Landing;

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import axios from "axios";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, Sparkles, Zap } from "lucide-react";
import { useSession } from "@/contexts/Session/SessionContext";
import LoadingScreen from "@/components/ui/LoadingScreen";
import ParticleBackground from "@/components/ui/ParticleBackground";

const quickLogin = [
  { label: "Admin", email: "admin@example.com", password: "Admin@123", color: "from-violet-500 to-purple-600" },
  { label: "HR", email: "hr@example.com", password: "HrUser@123", color: "from-sky-400 to-cyan-500" },
  { label: "Employee", email: "employee@example.com", password: "EmpUser@123", color: "from-emerald-400 to-teal-500" },
];

const Login = () => {
  const navigate = useNavigate();
  const { isLoading, isRedirecting } = useSession();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [buttonClicked, setButtonClicked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function handleEmailChange(e) {
    setEmail(e.target.value);
    setEmailError("");
  }

  function handlePasswordChange(e) {
    setPassword(e.target.value);
    setPasswordError("");
  }

  function fillDemo(acc) {
    setEmail(acc.email);
    setPassword(acc.password);
    setEmailError("");
    setPasswordError("");
  }

  async function handleLogin(event) {
    event.preventDefault();
    setButtonClicked(true);
    let valid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      setEmailError("Email is required.");
      valid = false;
    } else if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address.");
      valid = false;
    }

    if (!password) {
      setPasswordError("Password is required.");
      valid = false;
    }

    if (valid) {
      try {
        const response = await axios.post(
          "http://localhost:3000/api/auth/login",
          { email, password },
          { withCredentials: true }
        );
        toast.success("Welcome back! Redirecting...");
        const rolePath = response.data.role === "admin" ? "hr" : response.data.role;
        navigate(`/${rolePath}/dashboard`, { state: { isLoggedIn: true } });
      } catch (error) {
        console.error(error);
        toast.error("Invalid email or password.");
      }
    }

    setButtonClicked(false);
  }

  if (isLoading) return <LoadingScreen />;

  return (
    <div className="relative min-h-screen bg-[#020617] text-white overflow-hidden">
      <ParticleBackground />

      {/* Ambient blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-15%] left-[-10%] w-[500px] h-[500px] rounded-full bg-violet-600/12 blur-[100px] animate-blob" />
        <div className="absolute bottom-[-15%] right-[-10%] w-[450px] h-[450px] rounded-full bg-cyan-500/10 blur-[90px] animate-blob" style={{ animationDelay: "4s" }} />
      </div>

      {isRedirecting && <LoadingScreen message="Session found! Redirecting to dashboard..." />}

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 lg:grid-cols-2 items-center px-6 py-10 gap-8">

        {/* Left Panel */}
        <div className="hidden lg:flex flex-col gap-8 animate-fade-in-left">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center animate-glow-pulse">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold">HRMS<span className="text-gradient">Pro</span></span>
          </Link>

          <div className="relative rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-2xl overflow-hidden glass-card">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/15 via-transparent to-cyan-400/8 pointer-events-none" />
            <div className="relative space-y-6">
              <p className="text-sm uppercase tracking-[0.28em] text-violet-400 font-medium">Secure HR Portal</p>
              <h1 className="text-4xl font-bold leading-tight text-white">
                Your team's command center awaits.
              </h1>
              <p className="text-slate-400 leading-relaxed">
                Manage attendance, payroll, recruitment, and insights from a premium dashboard built for modern teams.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Zap, title: "Real-time Data", sub: "Live updates, always fresh" },
                  { icon: Lock, title: "Secure Access", sub: "Role-based protection" },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/10 bg-white/4 p-4">
                    <item.icon className="h-5 w-5 text-violet-400 mb-2" />
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.sub}</p>
                  </div>
                ))}
              </div>

              {/* Quick login pills */}
              <div className="pt-2">
                <p className="text-xs text-slate-500 mb-3 uppercase tracking-widest">Quick demo login</p>
                <div className="flex flex-wrap gap-2">
                  {quickLogin.map((acc) => (
                    <button
                      key={acc.label}
                      onClick={() => fillDemo(acc)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold text-white bg-gradient-to-r ${acc.color} hover:opacity-90 transition-opacity cursor-pointer`}
                    >
                      {acc.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-600 mt-2">Click to auto-fill credentials</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right — Form */}
        <div className="flex w-full items-center justify-center py-10">
          <form onSubmit={handleLogin} className="w-full max-w-md animate-fade-in-right">
            <div className="glass-card rounded-[2rem] border border-white/10 bg-slate-950/90 p-8 shadow-2xl">
              <div className="mb-8">
                {/* Mobile logo */}
                <div className="flex items-center gap-2 mb-6 lg:hidden">
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-lg font-bold">HRMS<span className="text-gradient">Pro</span></span>
                </div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500 mb-2">Welcome back</p>
                <h2 className="text-3xl font-bold text-white">Sign in to continue</h2>
              </div>

              {/* Quick login mobile */}
              <div className="flex gap-2 mb-6 lg:hidden">
                {quickLogin.map((acc) => (
                  <button
                    key={acc.label}
                    type="button"
                    onClick={() => fillDemo(acc)}
                    className={`flex-1 rounded-xl px-2 py-2 text-xs font-semibold text-white bg-gradient-to-r ${acc.color} hover:opacity-90 transition-opacity cursor-pointer`}
                  >
                    {acc.label}
                  </button>
                ))}
              </div>

              <div className="space-y-5">
                <div className="space-y-2 animate-fade-in-up delay-100">
                  <label htmlFor="email" className="text-sm font-medium text-slate-300">Email address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@company.com"
                      value={email}
                      onChange={handleEmailChange}
                      disabled={buttonClicked}
                      className="pl-10"
                    />
                  </div>
                  {emailError && <p className="text-sm text-rose-400 animate-fade-in-up">{emailError}</p>}
                </div>

                <div className="space-y-2 animate-fade-in-up delay-200">
                  <label htmlFor="password" className="text-sm font-medium text-slate-300">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={handlePasswordChange}
                      disabled={buttonClicked}
                      className="pl-10 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {passwordError && <p className="text-sm text-rose-400 animate-fade-in-up">{passwordError}</p>}
                </div>

                <div className="space-y-4 pt-2 animate-fade-in-up delay-300">
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 border-0 shadow-lg shadow-violet-900/30 text-base py-5"
                    disabled={buttonClicked}
                  >
                    {buttonClicked ? (
                      <Loader2 className="animate-spin mr-2 h-5 w-5" />
                    ) : (
                      <ArrowRight className="mr-2 h-5 w-5" />
                    )}
                    {buttonClicked ? "Signing in..." : "Sign in"}
                  </Button>

                  <div className="flex items-center justify-between text-sm">
                    <Link to="/reset-password/request" className="text-slate-400 hover:text-white transition-colors">
                      Forgot password?
                    </Link>
                    <Link to="/register" className="font-semibold text-violet-400 hover:text-violet-300 transition-colors">
                      Create account →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

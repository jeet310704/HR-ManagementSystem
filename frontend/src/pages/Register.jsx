import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import api from "@/lib/api";
import LoadingScreen from "@/components/ui/LoadingScreen";
import { Loader2 } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Full name is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!emailRegex.test(email)) newErrors.email = "Invalid email format";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 8)
      newErrors.password = "Password must be at least 8 characters";
    if (!confirmPassword) newErrors.confirmPassword = "Please confirm your password";
    else if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await api.post(
        "/auth/register",
        {
          name,
          email,
          password,
        },
        { withCredentials: true }
      );
      toast.success("Registration successful. Please log in.");
      navigate("/login");
    } catch (error) {
      console.error(error);
      const message =
        error?.response?.data?.message || "Registration failed. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingScreen message="Creating account..." />;
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.18),transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(56,189,248,0.14),transparent_24%),linear-gradient(180deg,#020617_0%,#08142c_100%)] text-white">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center px-6 py-10">
        <div className="hidden h-full flex-col justify-center gap-8 lg:flex">
          <div className="glass-card relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/90 p-10 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-cyan-400/10 opacity-80" />
            <div className="relative space-y-6">
              <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Ready for your team</p>
              <h1 className="text-5xl font-semibold leading-tight text-white">
                Register and launch your HR productivity suite.
              </h1>
              <p className="max-w-xl text-slate-400">
                Create an account for access to employee workflows, attendance tracking, payroll and analytics.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/90 p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Team-ready</p>
                  <p className="mt-3 text-xl font-semibold text-white">Role-based access</p>
                </div>
                <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/90 p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Secure</p>
                  <p className="mt-3 text-xl font-semibold text-white">Enterprise-grade data</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-full items-center justify-center py-10">
          <form onSubmit={handleSubmit} className="w-full max-w-md">
            <div className="glass-card rounded-[2rem] border border-white/10 bg-slate-950/95 p-10 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
              <div className="space-y-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Create account</p>
                  <h2 className="mt-3 text-4xl font-semibold text-white">Get started with HRMS</h2>
                </div>

                <div className="space-y-5">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-slate-200">
                      Full name
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors((prev) => ({ ...prev, name: "" }));
                      }}
                    />
                    {errors.name && <p className="text-sm text-rose-400">{errors.name}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-slate-200">
                      Email address
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors((prev) => ({ ...prev, email: "" }));
                      }}
                    />
                    {errors.email && <p className="text-sm text-rose-400">{errors.email}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="password" className="text-sm font-medium text-slate-200">
                      Password
                    </label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Create a password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setErrors((prev) => ({ ...prev, password: "" }));
                      }}
                    />
                    {errors.password && <p className="text-sm text-rose-400">{errors.password}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="confirmPassword" className="text-sm font-medium text-slate-200">
                      Confirm password
                    </label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setErrors((prev) => ({ ...prev, confirmPassword: "" }));
                      }}
                    />
                    {errors.confirmPassword && (
                      <p className="text-sm text-rose-400">{errors.confirmPassword}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading && <Loader2 className="animate-spin mr-2" />}
                    Create account
                  </Button>
                  <p className="text-center text-sm text-slate-400">
                    Already have an account?{' '}
                    <Link className="font-medium text-white hover:text-primary" to="/login">
                      Sign in
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;

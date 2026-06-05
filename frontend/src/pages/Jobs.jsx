import { JobApplicationForm } from "@/components/Jobs/JobApplicationForm";
import JobsHeroSection from "@/components/Jobs/JobsHeroSection";
import LoadingScreen from "@/components/ui/LoadingScreen";
import api from "@/lib/api";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";

const Jobs = () => {
  const [allJobs, setAllJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    async function fetchAllJobs() {
      setIsLoading(true);
      let response;
      try {
        response = await api.get("/recruitment/all-jobs", {
          withCredentials: true,
        });
        setAllJobs(response.data.allJobs);
      } catch {
        toast.error(response.data.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchAllJobs();
    setRefresh(false);
  }, [refresh]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative min-h-screen bg-[#020617] text-white">
      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16 border-b border-white/5 backdrop-blur-sm">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">HRMS<span className="text-gradient">Pro</span></span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button size="sm" className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 border-0 shadow-lg shadow-violet-900/30">
              Sign In <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </nav>

      <div className="flex flex-col gap-8 pb-16">
        <div>
          <JobsHeroSection />
        </div>
        <div className="px-6 sm:px-10 lg:px-16 flex flex-col gap-6">
          <h1 className="text-2xl font-bold">Available Jobs</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {allJobs.filter((job) => job.openings > 0).length > 0 ? (
              allJobs
                .filter((job) => job.openings > 0)
                .map((job) => (
                  <JobApplicationForm
                    key={job._id}
                    job={job}
                    setIsLoading={setIsLoading}
                    setRefresh={setRefresh}
                  />
                ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-20 gap-3">
                <p className="text-xl font-semibold text-slate-400">No open positions right now.</p>
                <p className="text-sm text-slate-500">Check back soon — new roles are posted regularly.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;

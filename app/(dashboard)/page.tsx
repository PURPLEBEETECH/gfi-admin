"use client";

import React from "react";
import { 
  Users, 
  Briefcase, 
  Clock, 
  ArrowUpRight, 
  TrendingUp,
  Activity,
  Sparkles,
  Loader2,
  Calendar
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useGetDashboardStatsQuery } from "@/lib/api/dashboardApi";

const DashboardPage = () => {
  const { data, isLoading } = useGetDashboardStatsQuery();

  const statsCards = [
    {
      label: "Active Vacancies",
      value: data?.stats?.activeVacancies || 0,
      icon: Briefcase,
      gradient: "from-primary to-[#8A4A81]",
      secondaryText: "Live positions"
    },
    {
      label: "Total Applicants",
      value: data?.stats?.totalApplicants || 0,
      icon: Users,
      gradient: "from-secondary to-[#F49A5B]",
      secondaryText: "Total candidates"
    },
    {
      label: "Pending Evaluations",
      value: data?.stats?.pendingEvaluations || 0,
      icon: Clock,
      gradient: "from-[#9CA3AF] to-[#6B7280]",
      secondaryText: "Action required"
    },
    {
      label: "Recruitment Rate",
      value: data?.stats?.recruitmentRate || "0%",
      icon: Sparkles,
      gradient: "from-green-500 to-[#AFBD77]",
      secondaryText: "Hiring success"
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[600px]">
        <Loader2 className="h-10 w-10 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Welcome Hero */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-primary rounded-[2.5rem] p-10 text-white shadow-2xl shadow-primary/20"
      >
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-2 mb-4 bg-white/10 w-fit px-4 py-1 rounded-full backdrop-blur-md border border-white/20">
            <TrendingUp className="h-4 w-4 text-secondary" />
            <span className="text-xs font-bold uppercase tracking-wider">Recruitment Analytics</span>
          </div>
          <h2 className="text-4xl font-black mb-4 tracking-tight leading-tight">
            How is Recruitment looking <br/> today, Manager?
          </h2>
          <p className="text-purple-100 text-lg font-medium opacity-80 leading-relaxed">
            You have <span className="text-secondary font-black">{data?.stats?.pendingEvaluations || 0} candidates</span> waiting for evaluation. 
            The current hiring success rate is <span className="text-secondary font-black">{data?.stats?.recruitmentRate || "0%"}</span>.
          </p>
          <div className="mt-8 flex gap-4">
            <Link href="/applications" className="px-8 py-3.5 bg-secondary text-white rounded-2xl font-black text-sm hover:scale-105 transition-all shadow-lg shadow-secondary/30">
              Review Candidates
            </Link>
            <Link href="/jobs" className="px-8 py-3.5 bg-white/10 text-white rounded-2xl font-black text-sm hover:bg-white/20 transition-all backdrop-blur-md border border-white/20">
              Manage Postings
            </Link>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-secondary/40 to-transparent rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] translate-y-1/2"></div>
        <Activity className="absolute right-10 bottom-10 h-64 w-64 text-white opacity-[0.03] rotate-12" />
      </motion.div>

      {/* Modern Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {statsCards.map((stat, index) => (
          <motion.div 
            key={index} 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="group bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className={`w-14 h-14 bg-gradient-to-br ${stat.gradient} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-black/5`}>
                <stat.icon className="h-7 w-7" />
              </div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">{stat.label}</p>
              <h3 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter leading-none">{stat.value}</h3>
              <p className="text-xs font-semibold text-gray-500 mt-3">{stat.secondaryText}</p>
            </div>
            
            <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${stat.gradient} translate-y-1 group-hover:translate-y-0 transition-transform`}></div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
        {/* Recent Applications Table */}
        <div className="xl:col-span-8 bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="p-8 border-b border-gray-50 dark:border-gray-700 flex justify-between items-center bg-gray-50/30">
            <div>
              <h3 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">Recent Candidate Submissions</h3>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Live Pipeline</p>
            </div>
            <Link href="/applications" className="px-6 py-2.5 bg-gray-100 hover:bg-primary hover:text-white rounded-xl font-black text-xs transition-all tracking-wider">
              VIEW ALL
            </Link>
          </div>
          <div className="p-4">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-400">
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em]">Applicant</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em]">Position</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em]">Status</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-700/50">
                  {data?.recentApplications?.length > 0 ? (
                    data.recentApplications.map((app: any, i: number) => (
                      <tr key={app._id} className="group hover:bg-gray-50/80 dark:hover:bg-gray-700/30 transition-all cursor-pointer">
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center text-primary font-black text-xs">
                              {app.personalInfo.fullName?.split(' ').map((n: any)=>n[0]).join('') || '?'}
                            </div>
                            <div>
                              <p className="font-bold text-gray-900 dark:text-white text-sm">{app.personalInfo.fullName}</p>
                              <p className="text-[10px] font-semibold text-gray-400 uppercase">{app.personalInfo.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-xs font-bold text-gray-700 dark:text-gray-300">{app.jobId?.title || "Unknown"}</p>
                          <p className="text-[9px] font-bold text-gray-400 uppercase">{app.jobId?.company}</p>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`inline-flex items-center px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                            app.status === 'Hired' ? 'bg-green-50 text-green-500' :
                            app.status === 'Rejected' ? 'bg-red-50 text-red-500' :
                            app.status === 'Shortlisted' ? 'bg-blue-50 text-blue-500' :
                            'bg-gray-100 text-gray-400'
                          }`}>
                            {app.status}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <Link href={`/applications/${app._id}`} className="h-8 w-8 rounded-lg bg-gray-50 group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-all inline-flex">
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-6 py-10 text-center text-gray-400 text-sm font-bold">No recent applications</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Hiring Distribution */}
        <div className="xl:col-span-4 space-y-8">
          <div className="bg-gradient-to-br from-[#181C31] to-[#2D2F40] rounded-[2.5rem] p-8 text-white shadow-xl shadow-black/10">
            <h3 className="text-lg font-black mb-6">Applications by Category</h3>
            <div className="space-y-5">
              {data?.hiringDistribution?.length > 0 ? (
                data.hiringDistribution.map((item: any, i: number) => (
                  <div key={i}>
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2 opacity-80">
                      <span>{item.label}</span>
                      <span>{item.percent}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${
                          i % 3 === 0 ? 'bg-blue-500' : i % 3 === 1 ? 'bg-primary' : 'bg-secondary'
                        }`} 
                        style={{ width: `${item.percent}%` }}
                      ></div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-white/40 italic">No data available</p>
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-8 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-8">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse"></div>
              <h3 className="text-lg font-black text-gray-900 dark:text-white tracking-tight">System Snapshot</h3>
            </div>
            <div className="space-y-6">
               <div className="flex items-center gap-4">
                 <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                   <Activity className="h-5 w-5" />
                 </div>
                 <div>
                   <p className="text-xs font-bold text-gray-700 dark:text-gray-200">System Online</p>
                   <p className="text-[10px] font-bold text-gray-400 uppercase">All services operational</p>
                 </div>
               </div>
               <div className="flex items-center gap-4">
                 <div className="h-10 w-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                   <Users className="h-5 w-5" />
                 </div>
                 <div>
                   <p className="text-xs font-bold text-gray-700 dark:text-gray-200">Database Live</p>
                   <p className="text-[10px] font-bold text-gray-400 uppercase">Synchronized with subsidiaries</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

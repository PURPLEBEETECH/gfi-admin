"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { 
  Users, 
  Search, 
  Download, 
  Eye, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  UserCircle, 
  Loader2, 
  Briefcase,
  ChevronDown,
  Filter
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetApplicationsQuery, useUpdateApplicationStatusMutation } from "@/lib/api/applicationApi";
import Link from "next/link";

const ApplicationsPage = () => {
  const { data: applications = [], isLoading } = useGetApplicationsQuery();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredApps = useMemo(() => {
    if (!Array.isArray(applications)) return [];
    return applications.filter((app: any) => {
      const nameMatch = app.personalInfo?.fullName?.toLowerCase().includes(searchQuery.toLowerCase());
      const roleMatch = app.jobId?.title?.toLowerCase().includes(searchQuery.toLowerCase());
      const statusMatch = statusFilter === "All Status" || app.status === statusFilter;
      return (nameMatch || roleMatch) && statusMatch;
    });
  }, [applications, searchQuery, statusFilter]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Approved":
      case "Shortlisted":
      case "Hired":
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 text-[10px] font-black rounded-full uppercase tracking-wider"><CheckCircle2 className="h-3 w-3" /> {status}</span>;
      case "Rejected":
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-700 text-[10px] font-black rounded-full uppercase tracking-wider"><XCircle className="h-3 w-3" /> {status}</span>;
      case "In Review":
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-700 text-[10px] font-black rounded-full uppercase tracking-wider"><Eye className="h-3 w-3" /> {status}</span>;
      default:
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-100 text-orange-700 text-[10px] font-black rounded-full uppercase tracking-wider"><Clock className="h-3 w-3" /> {status}</span>;
    }
  };

  const stats = {
    total: applications.length,
    pending: applications.filter((a: any) => a.status === "Pending").length,
    reviewing: applications.filter((a: any) => a.status === "In Review").length,
    hired: applications.filter((a: any) => a.status === "Hired").length,
  };

  const statusOptions = ["All Status", "Pending", "In Review", "Shortlisted", "Rejected", "Hired"];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Candidates</p>
            <p className="text-xl font-black text-gray-900 dark:text-white">{stats.total}</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pending Review</p>
            <p className="text-xl font-black text-gray-900 dark:text-white">{stats.pending}</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
            <Eye className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">In Review</p>
            <p className="text-xl font-black text-gray-900 dark:text-white">{stats.reviewing}</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Successful Hires</p>
            <p className="text-xl font-black text-gray-900 dark:text-white">{stats.hired}</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2rem] shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden min-h-[500px] relative">
        <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or position..."
              className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-900 border-2 border-transparent rounded-[1.25rem] focus:border-primary/20 transition-all outline-none text-sm font-bold shadow-inner"
            />
          </div>
          <div className="flex items-center gap-4">
             
             
             {/* Custom Select Dropdown */}
             <div className="relative" ref={dropdownRef}>
               <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-3 px-6 py-3.5 bg-gray-50 dark:bg-gray-900 border-2 border-transparent rounded-xl text-xs font-black uppercase tracking-widest text-gray-700 dark:text-gray-300 outline-none hover:border-primary/20 transition-all shadow-sm min-w-[160px] justify-between"
               >
                 <span className="flex items-center gap-2">
                   <Filter className="h-3.5 w-3.5 text-gray-400" />
                   {statusFilter}
                 </span>
                 <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
               </button>

               <AnimatePresence>
                 {isDropdownOpen && (
                   <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 5, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 z-[100] p-2 overflow-hidden"
                   >
                     {statusOptions.map((option) => (
                       <button
                        key={option}
                        onClick={() => {
                          setStatusFilter(option);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${statusFilter === option ? 'bg-primary/5 text-primary' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50'}`}
                       >
                         {option}
                         {statusFilter === option && <CheckCircle2 className="h-3.5 w-3.5" />}
                       </button>
                     ))}
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
          </div>
        </div>

        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm z-10">
            <Loader2 className="h-10 w-10 text-primary animate-spin" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 dark:bg-gray-900/50">
                  <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Candidate Info</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Applied For</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Application Date</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredApps.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-8 py-20 text-center text-gray-500 font-bold">
                      No applications found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredApps.map((app: any) => (
                    <tr key={app._id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-all group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-2xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                            <UserCircle className="h-7 w-7" />
                          </div>
                          <div>
                            <p className="font-black text-gray-900 dark:text-white capitalize text-sm">{app.personalInfo?.fullName}</p>
                            <p className="text-[11px] text-gray-400 font-bold">{app.personalInfo?.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-3.5 w-3.5 text-gray-400" />
                          <p className="text-xs font-black text-gray-700 dark:text-gray-300 uppercase tracking-tight">{app.jobId?.title || "Unknown Position"}</p>
                        </div>
                        <p className="text-[10px] text-gray-400 font-bold mt-1 uppercase tracking-widest">{app.jobId?.company}</p>
                      </td>
                      <td className="px-8 py-6 text-gray-500 text-xs font-bold whitespace-nowrap">
                        {new Date(app.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </td>
                      <td className="px-8 py-6">
                        {getStatusBadge(app.status)}
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link 
                            href={`/applications/${app._id}`}
                            className="p-2.5 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-xl transition-all" 
                            title="View Details"
                          >
                            <Eye className="h-5 w-5" />
                          </Link>
                          <a 
                            href={app.resumeUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-2.5 text-gray-400 hover:text-[#EF7622] hover:bg-[#EF7622]/5 rounded-xl transition-all" 
                            title="Download CV"
                          >
                            <Download className="h-5 w-5" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
        
        <div className="p-8 bg-gray-50/50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            Showing {filteredApps.length} of {applications.length} Applicants
          </p>
          <div className="flex gap-3">
            <button className="px-5 py-2.5 text-[10px] font-black uppercase tracking-widest text-gray-400 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl opacity-50 cursor-not-allowed shadow-sm">Previous</button>
            <button className="px-5 py-2.5 text-[10px] font-black uppercase tracking-widest text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-100 transition-all shadow-sm">Next</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ApplicationsPage;

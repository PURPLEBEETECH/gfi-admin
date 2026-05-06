"use client";

import React, { useState, useRef, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Download, 
  MapPin, 
  Mail, 
  Phone, 
  Calendar, 
  GraduationCap, 
  Briefcase, 
  FileText,
  User,
  Clock,
  CheckCircle2,
  XCircle,
  Loader2,
  ExternalLink,
  ChevronDown,
  Filter
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetApplicationByIdQuery, useUpdateApplicationStatusMutation } from "@/lib/api/applicationApi";
import { toast } from "sonner";

const ApplicationDetailsPage = () => {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data: application, isLoading, error } = useGetApplicationByIdQuery(id);
  const [updateStatus, { isLoading: isUpdating }] = useUpdateApplicationStatusMutation();
  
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

  const handleStatusUpdate = async (status: string) => {
    try {
      await updateStatus({ id, status }).unwrap();
      toast.success(`Application status updated to ${status}`);
      setIsDropdownOpen(false);
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[600px]">
        <Loader2 className="h-10 w-10 text-primary animate-spin" />
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[600px] text-center">
        <div className="h-16 w-16 bg-red-100 rounded-full flex items-center justify-center text-red-500 mb-4">
          <XCircle className="h-8 w-8" />
        </div>
        <h2 className="text-xl font-black text-gray-900 dark:text-white">Application Not Found</h2>
        <p className="text-gray-500 mt-2">The application you are looking for might have been removed.</p>
        <button onClick={() => router.back()} className="mt-6 px-6 py-3 bg-primary text-white rounded-xl font-bold">
          Go Back
        </button>
      </div>
    );
  }

  const { personalInfo, education, experience, coverLetter, resumeUrl, status, jobId, createdAt } = application;

  const statusOptions = ["Pending", "In Review", "Shortlisted", "Rejected", "Hired"];

  const getStatusStyle = (s: string) => {
    switch (s) {
      case "Shortlisted": return "bg-green-100 text-green-700";
      case "Rejected": return "bg-red-100 text-red-700";
      case "In Review": return "bg-blue-100 text-blue-700";
      case "Hired": return "bg-purple-100 text-purple-700";
      default: return "bg-orange-100 text-orange-700";
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20 animate-in fade-in duration-500">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-500 hover:text-primary transition-all font-bold text-xs uppercase tracking-widest"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Applications
        </button>
        <div className="flex items-center gap-3">
          <a 
            href={resumeUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 transition-all shadow-sm"
          >
            <Download className="h-4 w-4" /> Download Resume
          </a>
          <div className="h-10 w-[1px] bg-gray-200 dark:bg-gray-700 mx-2 hidden md:block" />
          
          {/* Custom Status Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              disabled={isUpdating}
              className="flex items-center gap-3 px-6 py-3 bg-primary text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-black transition-all shadow-lg shadow-primary/20 disabled:opacity-50 min-w-[180px] justify-between"
            >
              {isUpdating ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <span>Change Status</span>
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </>
              )}
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 5, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 z-[100] p-2 overflow-hidden"
                >
                  <p className="px-4 py-2 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-50 dark:border-gray-700 mb-1">
                    Select New Status
                  </p>
                  {statusOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleStatusUpdate(option)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${status === option ? 'bg-primary/5 text-primary' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50'}`}
                    >
                      {option}
                      {status === option && <CheckCircle2 className="h-3.5 w-3.5" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Personal Info Card */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 p-8 shadow-sm overflow-hidden relative">
            <div className="absolute top-0 right-0 p-6">
              <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${getStatusStyle(status)}`}>
                {status}
              </span>
            </div>

            <div className="flex flex-col items-center text-center mt-6">
              <div className="h-24 w-24 bg-primary/10 rounded-[2rem] flex items-center justify-center text-primary mb-6">
                <User className="h-12 w-12" />
              </div>
              <h2 className="text-2xl font-black text-gray-900 dark:text-white capitalize leading-tight">
                {personalInfo.fullName}
              </h2>
              <p className="text-sm font-bold text-primary mt-1 uppercase tracking-widest">
                Candidate ID: {id.slice(-8).toUpperCase()}
              </p>
              
              <div className="w-full h-[1px] bg-gray-100 dark:bg-gray-700 my-8" />

              <div className="w-full space-y-5">
                <div className="flex items-center gap-4 text-left">
                  <div className="h-10 w-10 bg-gray-50 dark:bg-gray-900 rounded-xl flex items-center justify-center text-gray-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email Address</p>
                    <p className="text-sm font-bold text-gray-700 dark:text-gray-300 truncate">{personalInfo.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-left">
                  <div className="h-10 w-10 bg-gray-50 dark:bg-gray-900 rounded-xl flex items-center justify-center text-gray-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Phone Number</p>
                    <p className="text-sm font-bold text-gray-700 dark:text-gray-300">{personalInfo.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-left">
                  <div className="h-10 w-10 bg-gray-50 dark:bg-gray-900 rounded-xl flex items-center justify-center text-gray-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Location</p>
                    <p className="text-sm font-bold text-gray-700 dark:text-gray-300">{personalInfo.address}, {personalInfo.lga}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-left">
                  <div className="h-10 w-10 bg-gray-50 dark:bg-gray-900 rounded-xl flex items-center justify-center text-gray-400">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Date of Birth</p>
                    <p className="text-sm font-bold text-gray-700 dark:text-gray-300">
                      {new Date(personalInfo.dob).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Job Details Card */}
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-[2.5rem] p-8 text-white shadow-lg shadow-primary/20 relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 opacity-10">
              <Briefcase className="h-40 w-40" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-2">Applied Position</p>
            <h3 className="text-xl font-black mb-6 leading-tight">{jobId?.title}</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm font-bold py-3 border-b border-white/5">
                <span className="opacity-60">Company</span>
                <span>{jobId?.company}</span>
              </div>
              <div className="flex justify-between items-center text-sm font-bold py-3 border-b border-white/5">
                <span className="opacity-60">Applied On</span>
                <span>{new Date(createdAt).toLocaleDateString()}</span>
              </div>
            </div>
            
            <button 
              onClick={() => router.push(`/jobs`)} 
              className="w-full mt-8 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
            >
              View Vacancy Details <ExternalLink className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Right Column: Experience, Education, Cover Letter */}
        <div className="lg:col-span-2 space-y-8">
          {/* Cover Letter Section */}
          <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-tight">Cover Letter</h3>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-6 text-gray-600 dark:text-gray-400 text-sm leading-relaxed whitespace-pre-wrap italic">
              "{coverLetter}"
            </div>
          </div>

          {/* Education Section */}
          <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-tight">Educational Background</h3>
            </div>
            <div className="space-y-6">
              {education.map((edu: any, index: number) => (
                <div key={index} className="flex gap-6 relative">
                  {index !== education.length - 1 && (
                    <div className="absolute left-5 top-12 bottom-0 w-[1px] bg-gray-100 dark:bg-gray-700" />
                  )}
                  <div className="h-10 w-10 rounded-full bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-xs font-black text-gray-400 border border-gray-100 dark:border-gray-700 z-10 shrink-0">
                    {index + 1}
                  </div>
                  <div className="space-y-2 pb-6">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <h4 className="font-black text-gray-900 dark:text-white text-base">{edu.school}</h4>
                      <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[9px] font-black text-gray-400 uppercase tracking-widest">{edu.grade}</span>
                    </div>
                    <p className="text-sm font-bold text-primary uppercase tracking-tight">{edu.qualification}</p>
                    <div className="flex items-center gap-2 text-[11px] text-gray-400 font-bold uppercase tracking-wider">
                      <Clock className="h-3 w-3" /> 
                      {new Date(edu.startDate).getFullYear()} — {new Date(edu.endDate).getFullYear()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Section */}
          <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                <Briefcase className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-tight">Professional Experience</h3>
            </div>
            <div className="space-y-8">
              {experience.map((exp: any, index: number) => (
                <div key={index} className="group">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h4 className="font-black text-gray-900 dark:text-white text-lg">{exp.role}</h4>
                      <p className="text-sm font-bold text-orange uppercase tracking-tight">{exp.company}</p>
                    </div>
                    <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900 rounded-xl text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-100 dark:border-gray-700 group-hover:border-primary/20 transition-all">
                      {new Date(exp.startDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })} — 
                      {exp.endDate ? new Date(exp.endDate).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "Present"}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-medium">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetailsPage;

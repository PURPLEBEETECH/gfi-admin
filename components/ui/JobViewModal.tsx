"use client";

import React from "react";
import Modal from "./Modal";
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  Globe, 
  FileText, 
  CheckCircle2, 
  DollarSign,
  Calendar
} from "lucide-react";

interface JobViewModalProps {
  job: any;
  isOpen: boolean;
  onClose: () => void;
}

const JobViewModal: React.FC<JobViewModalProps> = ({ job, isOpen, onClose }) => {
  if (!job) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Vacancy Details" maxWidth="max-w-3xl">
      <div className="space-y-8">
        {/* Header Info */}
        <div className="flex items-start gap-6">
          <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
            <Briefcase className="h-8 w-8" />
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-gray-900 dark:text-white">{job.title}</h2>
            <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-gray-500 uppercase tracking-widest">
              <span className="flex items-center gap-1.5 text-secondary">
                <Globe className="h-4 w-4" /> {job.company}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {job.location}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Clock, label: "Type", value: job.type, color: "text-blue-500", bg: "bg-blue-50" },
            { icon: CheckCircle2, label: "Status", value: job.status, color: "text-green-500", bg: "bg-green-50" },
            { icon: DollarSign, label: "Salary", value: job.salary || "Not Specified", color: "text-primary", bg: "bg-primary/5" },
            { icon: Calendar, label: "Deadline", value: (job.deadline && !isNaN(new Date(job.deadline).getTime())) ? new Date(job.deadline).toLocaleDateString() : "N/A", color: "text-orange-500", bg: "bg-orange-50" },
          ].map((stat, i) => (
            <div key={i} className={`${stat.bg} p-4 rounded-2xl border border-transparent`}>
              <stat.icon className={`h-5 w-5 ${stat.color} mb-2`} />
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-sm font-black text-gray-900 dark:text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-gray-900 dark:text-white font-black uppercase text-xs tracking-[0.2em]">
            <FileText className="h-4 w-4 text-primary" />
            Role Overview
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed font-medium whitespace-pre-wrap">
            {job.description}
          </p>
        </div>

        {/* Requirements & Responsibilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-gray-700 pb-2">Requirements</h4>
            <ul className="space-y-3">
              {job.requirements?.map((req: string, i: number) => (
                <li key={i} className="flex gap-3 text-sm font-medium text-gray-600 dark:text-gray-400">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  {req}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-gray-700 pb-2">Responsibilities</h4>
            <ul className="space-y-3">
              {job.responsibilities?.map((res: string, i: number) => (
                <li key={i} className="flex gap-3 text-sm font-medium text-gray-600 dark:text-gray-400">
                  <div className="h-1.5 w-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                  {res}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-gray-100 dark:border-gray-700 flex justify-end">
           <button 
             onClick={onClose}
             className="px-8 py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gray-200 transition-all"
           >
             Close Preview
           </button>
        </div>
      </div>
    </Modal>
  );
};

export default JobViewModal;

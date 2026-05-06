"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import { 
  ArrowLeft, 
  Send, 
  Briefcase, 
  MapPin, 
  Clock, 
  FileText, 
  Plus,
  Trash2,
  AlertCircle,
  Globe,
  Loader2,
  Edit3
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useCreateJobMutation } from "@/lib/api/jobApi";
import CustomSelect from "@/components/ui/CustomSelect";

const CreateJobPage = () => {
  const router = useRouter();
  const [createJob, { isLoading }] = useCreateJobMutation();
  const [isOtherCategory, setIsOtherCategory] = useState(false);

  const companyOptions = [
    { value: "Grace Eye Clinic", label: "Grace Eye Clinic" },
    { value: "Grace For Impact", label: "Grace For Impact" },
    { value: "Purple Bee Technologies", label: "Purple Bee Technologies" },
  ];

  const categoryOptions = [
    { value: "Health", label: "Health" },
    { value: "Education", label: "Education" },
    { value: "Agriculture", label: "Agriculture" },
    { value: "Logistics", label: "Logistics" },
    { value: "Admin", label: "Admin" },
    { value: "Other", label: "Other (Custom...)" },
  ];

  const typeOptions = [
    { value: "Full-time", label: "Full-time" },
    { value: "Contract", label: "Contract" },
    { value: "Volunteer", label: "Volunteer" },
    { value: "Part-time", label: "Part-time" },
  ];

  const formik = useFormik({
    initialValues: {
      title: "",
      company: "Grace Eye Clinic",
      category: "Health",
      customCategory: "",
      location: "",
      type: "Full-time",
      description: "",
      requirements: [""],
      responsibilities: [""],
      salary: "",
      deadline: "",
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Job title is required"),
      company: Yup.string().oneOf(["Grace Eye Clinic", "Grace For Impact", "Purple Bee Technologies"]).required("Company is required"),
      location: Yup.string().required("Location is required"),
      description: Yup.string().required("Description is required").min(50, "Description is too short"),
      deadline: Yup.date().required("Deadline is required"),
      customCategory: Yup.string().when("category", {
        is: "Other",
        then: (schema) => schema.required("Please specify the department/sector"),
        otherwise: (schema) => schema.optional(),
      }),
    }),
    onSubmit: async (values) => {
      try {
        const payload = {
          ...values,
          category: values.category === "Other" ? values.customCategory : values.category,
          status: "Active" // Default to Active as Draft is removed
        };
        await createJob(payload).unwrap();
        router.push("/jobs");
      } catch (err) {
        console.error("Failed to create job:", err);
      }
    },
  });

  const handleCategoryChange = (val: string) => {
    formik.setFieldValue("category", val);
    setIsOtherCategory(val === "Other");
    if (val !== "Other") {
      formik.setFieldValue("customCategory", "");
    }
  };

  const addField = (field: "requirements" | "responsibilities") => {
    formik.setFieldValue(field, [...formik.values[field], ""]);
  };

  const removeField = (field: "requirements" | "responsibilities", index: number) => {
    const newFields = [...formik.values[field]];
    newFields.splice(index, 1);
    formik.setFieldValue(field, newFields);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Link 
            href="/jobs" 
            className="h-10 w-10 flex items-center justify-center rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:bg-primary hover:text-white transition-all shadow-sm group"
          >
            <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          </Link>
          <div>
            <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Create Job Posting</h1>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">HR Recruitment Management</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => formik.handleSubmit()}
            disabled={isLoading}
            className="px-8 py-3 bg-primary text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-lg shadow-primary/20 flex items-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            {isLoading ? "Publishing..." : "Post Vacancy"}
          </button>
        </div>
      </div>

      <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Form Area */}
        <div className="xl:col-span-2 space-y-8">
          {/* Basic Information */}
          <div className="bg-white dark:bg-gray-800 rounded-[2rem] p-8 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Briefcase className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-black text-gray-900 dark:text-white">Position Details</h3>
            </div>

            <div className="space-y-6">
              <CustomSelect
                label="Target Company"
                options={companyOptions}
                value={formik.values.company}
                onChange={(val) => formik.setFieldValue("company", val)}
                error={formik.touched.company ? (formik.errors.company as string) : undefined}
              />

              <div className="group">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 block">Official Job Title</label>
                <input
                  type="text"
                  {...formik.getFieldProps("title")}
                  placeholder="e.g. Senior Project Manager"
                  className={`w-full px-5 py-4 bg-gray-50 dark:bg-gray-900/50 border-2 rounded-2xl outline-none transition-all ${
                    formik.touched.title && formik.errors.title ? "border-red-300 focus:border-red-500" : "border-transparent focus:border-primary/30"
                  }`}
                />
                {formik.touched.title && formik.errors.title && (
                  <p className="mt-2 text-xs font-bold text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {formik.errors.title}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <CustomSelect
                    label="Department / Sector"
                    options={categoryOptions}
                    value={formik.values.category}
                    onChange={handleCategoryChange}
                  />
                  <AnimatePresence>
                    {isOtherCategory && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="group"
                      >
                        <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2 block">Specify Department</label>
                        <div className="relative">
                          <Edit3 className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/50" />
                          <input
                            type="text"
                            {...formik.getFieldProps("customCategory")}
                            placeholder="Type department name..."
                            className={`w-full pl-12 pr-5 py-3 bg-primary/5 border-2 rounded-xl outline-none transition-all ${
                              formik.touched.customCategory && formik.errors.customCategory ? "border-red-300" : "border-primary/20 focus:border-primary"
                            }`}
                          />
                        </div>
                        {formik.touched.customCategory && formik.errors.customCategory && (
                          <p className="mt-2 text-xs font-bold text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {formik.errors.customCategory}</p>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <CustomSelect
                  label="Contract Type"
                  options={typeOptions}
                  value={formik.values.type}
                  onChange={(val) => formik.setFieldValue("type", val)}
                />
              </div>

              <div className="group">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 block">Work Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    {...formik.getFieldProps("location")}
                    placeholder="e.g. Lagos, Nigeria"
                    className={`w-full pl-12 pr-5 py-4 bg-gray-50 dark:bg-gray-900/50 border-2 rounded-2xl outline-none transition-all ${
                      formik.touched.location && formik.errors.location ? "border-red-300 focus:border-red-500" : "border-transparent focus:border-primary/30"
                    }`}
                  />
                </div>
                {formik.touched.location && formik.errors.location && (
                  <p className="mt-2 text-xs font-bold text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {formik.errors.location}</p>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white dark:bg-gray-800 rounded-[2rem] p-8 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-10 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-black text-gray-900 dark:text-white">Role Overview</h3>
            </div>
            
            <div className="group">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 block">Detailed Description</label>
              <textarea
                {...formik.getFieldProps("description")}
                rows={8}
                placeholder="Outline the key aspects of the role, team structure, and expectations..."
                className={`w-full px-5 py-4 bg-gray-50 dark:bg-gray-900/50 border-2 rounded-2xl outline-none transition-all resize-none ${
                  formik.touched.description && formik.errors.description ? "border-red-300 focus:border-red-500" : "border-transparent focus:border-primary/30"
                }`}
              ></textarea>
              {formik.touched.description && formik.errors.description && (
                <p className="mt-2 text-xs font-bold text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {formik.errors.description}</p>
              )}
            </div>
          </div>

          {/* List Components (Requirements & Responsibilities) */}
          {[
            { label: "Job Requirements", field: "requirements" as const },
            { label: "Responsibilities", field: "responsibilities" as const }
          ].map((section, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-[2rem] p-8 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-black text-gray-900 dark:text-white tracking-tight">{section.label}</h3>
                <button 
                  type="button"
                  onClick={() => addField(section.field)}
                  className="flex items-center gap-2 text-xs font-black text-primary hover:text-secondary transition-all"
                >
                  <Plus className="h-4 w-4" /> ADD ITEM
                </button>
              </div>

              <div className="space-y-4">
                {formik.values[section.field].map((val, i) => (
                  <div key={i} className="flex gap-3">
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => {
                        const newFields = [...formik.values[section.field]];
                        newFields[i] = e.target.value;
                        formik.setFieldValue(section.field, newFields);
                      }}
                      placeholder={`Requirement #${i + 1}`}
                      className="flex-1 px-5 py-3 bg-gray-50 dark:bg-gray-900/50 border-2 border-transparent rounded-xl outline-none focus:border-primary/30 transition-all font-medium"
                    />
                    {formik.values[section.field].length > 1 && (
                      <button 
                        type="button"
                        onClick={() => removeField(section.field, i)}
                        className="p-3 text-gray-400 hover:text-red-500 transition-all"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Info Area */}
        <div className="space-y-8">
          <div className="bg-white dark:bg-gray-800 rounded-[2rem] p-8 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-black text-gray-900 dark:text-white tracking-tight mb-8">Administration</h3>
            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 block">Application Deadline</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="date"
                    {...formik.getFieldProps("deadline")}
                    className={`w-full pl-12 pr-5 py-4 bg-gray-50 dark:bg-gray-900/50 border-2 rounded-2xl outline-none transition-all ${
                      formik.touched.deadline && formik.errors.deadline ? "border-red-300 focus:border-red-500" : "border-transparent focus:border-primary/30"
                    }`}
                  />
                </div>
                {formik.touched.deadline && formik.errors.deadline && (
                  <p className="mt-2 text-xs font-bold text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {formik.errors.deadline}</p>
                )}
              </div>

              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 block">Salary Range (Monthly)</label>
                <input
                  type="text"
                  {...formik.getFieldProps("salary")}
                  placeholder="e.g. $2,000 - $3,500"
                  className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-900/50 border-2 border-transparent rounded-2xl outline-none focus:border-primary/30 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Visibility Info */}
          <div className="bg-gradient-to-br from-primary to-[#2D2F40] rounded-[2rem] p-8 text-white shadow-xl shadow-primary/10 relative overflow-hidden">
             <div className="relative z-10">
               <div className="h-12 w-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                 <Globe className="h-6 w-6 text-secondary" />
               </div>
               <h4 className="text-xl font-black tracking-tight mb-2">Corporate Visibility</h4>
               <p className="text-sm text-purple-100/70 font-medium leading-relaxed">
                 Once published, this vacancy will be instantly visible across all corporate HR channels.
               </p>
               <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Ready for Broadcast</span>
               </div>
             </div>
             <div className="absolute -right-10 -bottom-10 h-48 w-48 bg-white/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateJobPage;

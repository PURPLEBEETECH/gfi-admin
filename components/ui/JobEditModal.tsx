"use client";

import React, { useEffect } from "react";
import Modal from "./Modal";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useUpdateJobMutation } from "@/lib/api/jobApi";
import CustomSelect from "./CustomSelect";
import { Loader2, Save } from "lucide-react";

interface JobEditModalProps {
  job: any;
  isOpen: boolean;
  onClose: () => void;
}

const JobEditModal: React.FC<JobEditModalProps> = ({ job, isOpen, onClose }) => {
  const [updateJob, { isLoading }] = useUpdateJobMutation();

  const formik = useFormik({
    initialValues: {
      title: "",
      company: "",
      category: "",
      location: "",
      type: "",
      description: "",
      deadline: "",
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Required"),
      company: Yup.string().required("Required"),
      location: Yup.string().required("Required"),
      description: Yup.string().required("Required").min(50, "Too short"),
      deadline: Yup.date().required("Required"),
    }),
    onSubmit: async (values) => {
      try {
        if (job?._id) {
          await updateJob({ id: job._id, ...values }).unwrap();
          onClose();
        }
      } catch (err) {
        console.error("Failed to update:", err);
      }
    },
  });

  useEffect(() => {
    if (job) {
      formik.setValues({
        title: job.title || "",
        company: job.company || "",
        category: job.category || "",
        location: job.location || "",
        type: job.type || "",
        description: job.description || "",
        deadline: (job.deadline && !isNaN(new Date(job.deadline).getTime())) ? new Date(job.deadline).toISOString().split('T')[0] : "",
      });
    }
  }, [job]);

  if (!job) return null;

  const companyOptions = [
    { value: "Grace Eye Clinic", label: "Grace Eye Clinic" },
    { value: "Grace For Impact", label: "Grace For Impact" },
    { value: "Purple Bee Technologies", label: "Purple Bee Technologies" },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Vacancy" maxWidth="max-w-2xl">
      <form onSubmit={formik.handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CustomSelect
            label="Subsidiary"
            options={companyOptions}
            value={formik.values.company}
            onChange={(val) => formik.setFieldValue("company", val)}
          />
          <div className="group">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 block">Job Title</label>
            <input
              type="text"
              {...formik.getFieldProps("title")}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border-2 border-transparent focus:border-primary/20 rounded-xl outline-none font-bold transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="group">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 block">Location</label>
            <input
              type="text"
              {...formik.getFieldProps("location")}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border-2 border-transparent focus:border-primary/20 rounded-xl outline-none font-bold transition-all"
            />
          </div>
          <div className="group">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 block">Deadline</label>
            <input
              type="date"
              {...formik.getFieldProps("deadline")}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border-2 border-transparent focus:border-primary/20 rounded-xl outline-none font-bold transition-all"
            />
          </div>
        </div>

        <div className="group">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 block">Description</label>
          <textarea
            {...formik.getFieldProps("description")}
            rows={5}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border-2 border-transparent focus:border-primary/20 rounded-xl outline-none font-bold transition-all resize-none"
          />
        </div>

        <div className="flex justify-end gap-3 pt-6 border-t border-gray-100 dark:border-gray-700">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 bg-gray-100 text-gray-600 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gray-200 transition-all"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="px-8 py-3 bg-primary text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-black shadow-lg shadow-primary/20 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {isLoading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default JobEditModal;

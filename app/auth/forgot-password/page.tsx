"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Link from "next/link";
import { Mail, Loader2, AlertCircle, ArrowLeft, CheckCircle2, ShieldQuestion } from "lucide-react";
import { useForgotPasswordMutation } from "@/lib/api/authApi";
import { motion, AnimatePresence } from "framer-motion";

const ForgotPasswordPage = () => {
  const [forgotPassword, { isLoading, error, isSuccess }] = useForgotPasswordMutation();
  const [errorMessage, setErrorMessage] = useState("");

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email address").required("Required"),
    }),
    onSubmit: async (values) => {
      try {
        setErrorMessage("");
        await forgotPassword(values).unwrap();
      } catch (err: any) {
        setErrorMessage(err?.data?.message || "Something went wrong. Please try again.");
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center mesh-gradient px-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] -ml-48 -mb-48" />

      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full relative z-10"
      >
        <div className="glass p-10 rounded-[2.5rem] shadow-2xl border border-white/20 dark:border-white/5">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div className="text-center mb-10">
                  <div className="mx-auto h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 ring-4 ring-primary/5">
                    <ShieldQuestion className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                    Recover Access
                  </h2>
                  <p className="mt-3 text-gray-500 dark:text-gray-400 font-medium">
                    Forgotten security credentials? Enter your registered email to receive recovery protocols.
                  </p>
                </div>

                <form className="space-y-6" onSubmit={formik.handleSubmit}>
                  {(error || errorMessage) && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-r-xl flex items-center gap-3"
                    >
                      <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                      <p className="text-xs font-bold text-red-600 dark:text-red-400">
                        {errorMessage || (error as any)?.data?.message || "Recovery failed."}
                      </p>
                    </motion.div>
                  )}

                  <div className="group">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1 mb-2 block transition-colors group-focus-within:text-primary">
                      Registered Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-primary transition-all" />
                      </div>
                      <input
                        id="email"
                        type="email"
                        {...formik.getFieldProps("email")}
                        className={`block w-full pl-12 pr-4 py-4 bg-white/50 dark:bg-gray-800/50 border-2 rounded-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-primary/5 ${
                          formik.touched.email && formik.errors.email
                            ? "border-red-300 focus:border-red-500"
                            : "border-gray-100 dark:border-gray-700 focus:border-primary"
                        }`}
                        placeholder="admin@graceforimpact.org"
                      />
                    </div>
                    {formik.touched.email && formik.errors.email && (
                      <p className="mt-2 text-xs font-bold text-red-500 ml-1 italic">{formik.errors.email}</p>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 bg-primary text-white text-sm font-black uppercase tracking-widest rounded-2xl shadow-lg shadow-primary/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <Loader2 className="animate-spin h-5 w-5" />
                    ) : (
                      "Initiate Recovery"
                    )}
                  </motion.button>

                  <div className="text-center mt-6">
                    <Link
                      href="/auth/login"
                      className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-primary transition-colors group"
                    >
                      <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                      Back to Safe Portal
                    </Link>
                  </div>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-4"
              >
                <div className="mx-auto h-20 w-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-8 ring-8 ring-green-50 dark:ring-green-900/10">
                  <CheckCircle2 className="h-10 w-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-4">
                  Transmission Sent
                </h2>
                <p className="text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                  Recovery protocols have been dispatched to <br />
                  <span className="font-black text-gray-900 dark:text-white underline decoration-primary/30 underline-offset-4">
                    {formik.values.email}
                  </span>
                </p>
                <div className="mt-10">
                  <Link
                    href="/auth/login"
                    className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-black uppercase tracking-widest rounded-xl hover:bg-primary dark:hover:bg-primary transition-colors"
                  >
                    Return to Login
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;

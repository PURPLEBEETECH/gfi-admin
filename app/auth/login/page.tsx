"use client";

import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Link from "next/link";
import Image from "next/image";
import { LogIn, Mail, Lock, Loader2, AlertCircle, ArrowRight } from "lucide-react";
import { useLoginMutation } from "@/lib/api/authApi";
import { useAppDispatch } from "@/lib/hooks";
import { setCredentials } from "@/lib/features/auth/authSlice";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const LoginPage = () => {
  const [login, { isLoading, error }] = useLoginMutation();
  const dispatch = useAppDispatch();
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email address").required("Required"),
      password: Yup.string().min(6, "Must be 6 characters or more").required("Required"),
    }),
    onSubmit: async (values) => {
      try {
        const userData = await login(values).unwrap();
        dispatch(setCredentials({ 
          user: userData, 
          accessToken: userData.accessToken, 
          refreshToken: userData.refreshToken 
        }));
        router.push("/");
      } catch (err: any) {
        console.error("Failed to login:", err);
      }
    },
  });

  return (
    <div className="min-h-screen flex mesh-gradient overflow-hidden">
      {/* Left Side: Illustration & Branding */}
      <motion.div 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="hidden lg:flex lg:w-1/2 relative bg-primary items-center justify-center p-12 overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="/auth-illustration.png"
            alt="Grace For Impact Illustration"
            fill
            className="object-cover opacity-60 mix-blend-overlay"
            priority
          />
        </div>
        
        {/* Animated Orbs for extra depth */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-secondary/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent/20 rounded-full blur-[100px] animate-pulse" />

        <div className="relative z-10 text-white max-w-lg">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h1 className="text-5xl font-black mb-6 leading-tight">
              Empowering Change, <br />
              <span className="text-secondary">Delivering Grace.</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed font-light">
              Manage the global impact of Grace For Impact through our unified administrative portal. 
              Efficiency meets purpose.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="h-1 w-24 bg-secondary mt-8 origin-left" 
          />
        </div>
      </motion.div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 relative">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-md w-full"
        >
          {/* Logo or Brand Mark */}
          <div className="mb-10 flex items-center gap-3">
            <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">
              G
            </div>
            <span className="text-2xl font-black tracking-tight text-gray-900 dark:text-white uppercase">
              GFI <span className="text-primary font-light">Admin</span>
            </span>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Portal Access
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium">
              Authenticating for mission-critical operations.
            </p>
          </div>

          <form className="space-y-6" onSubmit={formik.handleSubmit}>
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-r-xl flex items-center gap-3">
                    <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                    <p className="text-xs font-bold text-red-600 dark:text-red-400">
                      {(error as any)?.data?.message || "Access denied. Verify credentials."}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-4">
              {/* Email */}
              <div className="group">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1 mb-2 block transition-colors group-focus-within:text-primary">
                  Admin Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-primary transition-all" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    {...formik.getFieldProps("email")}
                    className={`block w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-800/50 border-2 rounded-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-primary/5 ${
                      formik.touched.email && formik.errors.email
                        ? "border-red-300 focus:border-red-500"
                        : "border-gray-100 dark:border-gray-700 focus:border-primary"
                    }`}
                    placeholder="admin@graceforimpact.org"
                  />
                </div>
                {formik.touched.email && formik.errors.email && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-xs font-bold text-red-500 ml-1 italic">
                    {formik.errors.email}
                  </motion.p>
                )}
              </div>

              {/* Password */}
              <div className="group">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-primary">
                    Password
                  </label>
                  <Link href="/auth/forgot-password" className="text-xs font-bold text-primary hover:text-secondary transition-colors">
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-primary transition-all" />
                  </div>
                  <input
                    id="password"
                    type="password"
                    {...formik.getFieldProps("password")}
                    className={`block w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-800/50 border-2 rounded-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-primary/5 ${
                      formik.touched.password && formik.errors.password
                        ? "border-red-300 focus:border-red-500"
                        : "border-gray-100 dark:border-gray-700 focus:border-primary"
                    }`}
                    placeholder="••••••••••••"
                  />
                </div>
                {formik.touched.password && formik.errors.password && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-xs font-bold text-red-500 ml-1 italic">
                    {formik.errors.password}
                  </motion.p>
                )}
              </div>
            </div>

            <div className="pt-2">
              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: "#000" }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 py-4 bg-primary text-white text-sm font-black uppercase tracking-widest rounded-2xl shadow-lg shadow-primary/20 transition-all disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 className="animate-spin h-5 w-5" />
                ) : (
                  <>
                    Grant Access <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </motion.button>
            </div>

            <p className="text-center text-sm text-gray-500 font-medium">
              Unauthorized access is strictly monitored.
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
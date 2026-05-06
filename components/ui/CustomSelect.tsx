"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Option {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface CustomSelectProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  className?: string;
  error?: string;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  options,
  value,
  onChange,
  label,
  placeholder = "Select an option",
  className,
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={cn("relative w-full group", className)} ref={containerRef}>
      {label && (
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 block group-focus-within:text-primary transition-colors">
          {label}
        </label>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-full flex items-center justify-between px-5 py-4 bg-gray-50 dark:bg-gray-900/50 border-2 rounded-2xl transition-all outline-none text-left font-bold",
          isOpen ? "border-primary/30 ring-4 ring-primary/5 shadow-lg" : "border-transparent hover:bg-gray-100 dark:hover:bg-gray-900",
          error ? "border-red-300" : ""
        )}
      >
        <div className="flex items-center gap-3">
          {selectedOption?.icon && <span className="text-primary">{selectedOption.icon}</span>}
          <span className={selectedOption ? "text-gray-900 dark:text-white" : "text-gray-400 font-medium"}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>
        <ChevronDown className={cn("h-5 w-5 text-gray-400 transition-transform duration-300", isOpen ? "rotate-180" : "")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 5, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute z-50 w-full mt-2 bg-white/80 dark:bg-gray-800/90 backdrop-blur-xl border border-gray-100 dark:border-white/5 rounded-2xl shadow-2xl overflow-hidden py-2"
          >
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full flex items-center justify-between px-5 py-3 hover:bg-primary hover:text-white transition-all text-left font-bold text-sm",
                  value === option.value ? "text-primary bg-primary/5" : "text-gray-600 dark:text-gray-300"
                )}
              >
                <div className="flex items-center gap-3">
                  {option.icon && <span className={cn("transition-colors", value === option.value ? "text-primary group-hover:text-white" : "")}>{option.icon}</span>}
                  <span>{option.label}</span>
                </div>
                {value === option.value && <Check className="h-4 w-4" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <p className="mt-2 text-xs font-bold text-red-500 flex items-center gap-1 animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
};

export default CustomSelect;

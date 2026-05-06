"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Briefcase, 
  UserSquare2, 
  LogOut,
  ChevronRight,
  X
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useAppDispatch } from "@/lib/hooks";
import { logout } from "@/lib/features/auth/authSlice";
import { useRouter } from "next/navigation";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Briefcase, label: "Job Placements", href: "/jobs" },
  { icon: UserSquare2, label: "Applications", href: "/applications" },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const router = useRouter();

  return (
    <div className={cn(
      "h-screen w-64 bg-white dark:bg-gray-800 border-r border-gray-100 dark:border-gray-700 flex flex-col fixed left-0 top-0 z-[50] transition-all duration-500 lg:translate-x-0 shadow-2xl lg:shadow-none",
      isOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      <div className="p-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group" onClick={onClose}>
          <div className="h-10 w-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
            <span className="text-white font-black text-2xl">G</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black text-gray-900 dark:text-white tracking-tight">
              GFI Admin
            </span>
            <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] -mt-1">
              HR Management
            </span>
          </div>
        </Link>
        
        {/* Mobile Close Button */}
        <button 
          onClick={onClose}
          className="lg:hidden p-2 text-gray-400 hover:text-primary transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Main Menu</p>
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-300 group relative overflow-hidden",
                isActive
                  ? "bg-primary text-white shadow-xl shadow-primary/25"
                  : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-primary"
              )}
            >
              <div className="flex items-center gap-3 relative z-10">
                <item.icon className={cn("h-5 w-5 transition-colors duration-300", isActive ? "text-white" : "group-hover:text-primary")} />
                <span className="font-bold text-sm tracking-tight">{item.label}</span>
              </div>
              {isActive && <ChevronRight className="h-4 w-4 relative z-10 animate-pulse" />}
              {!isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-gray-50 dark:border-gray-700">
        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-4 mb-4 hidden lg:block">
          <p className="text-[10px] font-bold text-gray-400 uppercase mb-2 text-center">System Status</p>
          <div className="flex items-center justify-center gap-2">
            <div className="h-2 w-2 bg-green-500 rounded-full animate-ping"></div>
            <span className="text-xs font-bold text-gray-600 dark:text-gray-400">All Systems Operational</span>
          </div>
        </div>
        <button 
          onClick={() => {
            dispatch(logout());
            document.cookie = "gfi_admin_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
            router.push("/auth/login");
          }}
          className="flex items-center gap-3 px-4 py-3 w-full text-gray-500 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/10 hover:text-red-500 rounded-xl transition-all font-bold text-sm"
        >
          <LogOut className="h-5 w-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

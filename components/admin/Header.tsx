"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { UserCircle, Globe, Menu } from "lucide-react";
import Link from 'next/link';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  const pathname = usePathname();
  
  const getPageTitle = (path: string) => {
    if (path === "/") return "Dashboard Overview";
    const segment = path.split("/").pop();
    if (!segment) return "Admin Dashboard";
    return segment.charAt(0).toUpperCase() + segment.slice(1);
  };

  return (
    <header className="h-20 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-700 flex items-center justify-between px-4 md:px-8 sticky top-0 z-[45]">
      <div className="flex items-center gap-4">
        {/* Mobile Menu Trigger */}
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 text-gray-500 hover:text-primary transition-all bg-gray-50 dark:bg-gray-900 rounded-xl border border-transparent hover:border-primary/20"
        >
          <Menu size={20} />
        </button>

        <div className="h-10 w-1 p-0.5 bg-gradient-to-b from-primary to-secondary rounded-full hidden md:block"></div>
        <div>
          <h1 className="text-lg md:text-xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
            {getPageTitle(pathname)}
          </h1>
          <p className="hidden sm:block text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            Welcome back, Human Resources Manager
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        {/* External Link - Hidden on very small mobile */}
        <Link 
          href="http://localhost:3000" 
          target="_blank"
          className="hidden xl:flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-900 hover:bg-primary/5 text-gray-600 dark:text-gray-400 hover:text-primary rounded-xl transition-all duration-300 text-xs font-bold border border-transparent hover:border-primary/20"
        >
          <Globe className="h-4 w-4" />
          Visit Live Site
        </Link>

        {/* Profile */}
        <div className="flex items-center gap-3 pl-2 md:pl-4 border-l border-gray-100 dark:border-gray-700">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-black text-gray-900 dark:text-white leading-none">John Doe</p>
            <p className="text-[10px] font-bold text-secondary uppercase tracking-tighter mt-1">Super Admin</p>
          </div>
          <div className="h-9 w-9 md:h-10 md:w-10 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center border border-gray-200 dark:border-gray-600">
            <UserCircle className="h-5 w-5 md:h-6 md:w-6 text-gray-500" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

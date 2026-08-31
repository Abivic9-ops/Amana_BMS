"use client";

import React, { useState } from "react";
import { RoleSwitcherBanner } from "./role-switcher-banner";
import { SidebarNav } from "./sidebar-nav";
import { useRoleContext } from "@/context/role-context";
import { USER_ROLES } from "@/lib/constants";
import { Bell, Menu, X, Search, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const { currentRole, currentUser } = useRoleContext();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 font-sans">
      {/* Top Interactive Role Preview Switcher */}
      <RoleSwitcherBanner />

      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Sidebar */}
        <div className="hidden md:flex shrink-0">
          <SidebarNav />
        </div>

        {/* Mobile Slide-out Drawer */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <div className="relative z-10 w-64 max-w-[80vw]">
              <SidebarNav />
            </div>
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="absolute top-4 right-4 z-20 text-white p-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          {/* Header Bar */}
          <header className="h-16 border-b bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 px-4 md:px-6 flex items-center justify-between sticky top-0 z-30 shadow-sm">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileSidebarOpen(true)}
                className="md:hidden p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Menu className="w-5 h-5 text-slate-700 dark:text-slate-300" />
              </button>

              <div className="flex items-center gap-2">
                <Badge variant="outline" className="hidden sm:inline-flex border-slate-300">
                  {currentUser.schoolName}
                </Badge>
                <span className="text-slate-400 hidden sm:inline">•</span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  {USER_ROLES[currentRole].label} Portal
                </span>
              </div>
            </div>

            {/* Header Right Actions */}
            <div className="flex items-center gap-3">
              <div className="relative hidden sm:block w-48 lg:w-64">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Quick search..."
                  className="w-full pl-9 pr-3 py-1.5 text-xs rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <button className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
              </button>

              <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-1" />

              <div className="flex items-center gap-2">
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-full object-cover border border-emerald-500"
                />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 hidden lg:inline">
                  {currentUser.name}
                </span>
              </div>
            </div>
          </header>

          {/* Page Content Viewport */}
          <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

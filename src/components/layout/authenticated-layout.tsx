"use client";

import React, { useState } from "react";
import { RoleSwitcherBanner } from "./role-switcher-banner";
import { SidebarNav } from "./sidebar-nav";
import { useRoleContext } from "@/context/role-context";
import { USER_ROLES } from "@/lib/constants";
import { Bell, Mail, Menu, X, Search, Command } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const { currentRole, currentUser } = useRoleContext();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 font-sans">
      {/* Top Role Preview Switcher Banner */}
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
          {/* Header Bar matching media_1788173712671.jpg */}
          <header className="h-16 border-b bg-white border-slate-200 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30 shadow-xs">
            
            {/* Left: Mobile Toggle & Live Status Indicator */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileSidebarOpen(true)}
                className="md:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-700"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-700">Live</span>
              </div>
            </div>

            {/* Center: Global Search Bar with ⌘K Badge */}
            <div className="relative hidden sm:block w-72 lg:w-[480px]">
              <Search className="w-4 h-4 absolute left-3.5 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search books, students, staff, reservations..."
                className="w-full pl-10 pr-12 py-2 text-xs rounded-full border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/30 focus:border-[#1D4ED8] transition-all font-medium text-slate-800 placeholder:text-slate-400"
              />
              <div className="absolute right-3 top-2 flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-200/70 border border-slate-300 text-[10px] font-mono text-slate-600 font-bold select-none">
                <Command className="w-2.5 h-2.5" />
                <span>K</span>
              </div>
            </div>

            {/* Right: Notifications, Messages, User Profile */}
            <div className="flex items-center gap-3 sm:gap-4">
              
              {/* Notification Bell with Badge 6 */}
              <button className="relative p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
                <Bell className="w-5 h-5 text-slate-700" />
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
                  6
                </span>
              </button>

              {/* Messages Mail Icon with Badge 4 */}
              <button className="relative p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
                <Mail className="w-5 h-5 text-slate-700" />
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
                  4
                </span>
              </button>

              <div className="h-7 w-px bg-slate-200 mx-0.5" />

              {/* Profile Avatar & Info */}
              <div className="flex items-center gap-2.5">
                <img
                  src={currentUser.avatarUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"}
                  alt={currentUser.name}
                  className="w-9 h-9 rounded-full object-cover border-2 border-emerald-500 shadow-xs"
                />
                <div className="hidden lg:flex flex-col">
                  <span className="text-xs font-bold text-slate-900 leading-tight">
                    {currentUser.name}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 leading-tight mt-0.5">
                    Book Custodian • Library
                  </span>
                </div>
              </div>

            </div>
          </header>

          {/* Page Content Viewport */}
          <main className="flex-1 p-4 md:p-8 max-w-[1500px] w-full mx-auto space-y-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

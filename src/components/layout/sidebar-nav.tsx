"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRoleContext } from "@/context/role-context";
import { UserRole } from "@/lib/constants";
import { AmanaLogo } from "@/components/ui/amana-logo";
import {
  LayoutDashboard,
  Building2,
  Users,
  BookOpen,
  ArrowRightLeft,
  DollarSign,
  QrCode,
  FileCheck,
  ShieldCheck,
  History,
  Settings,
  BookMarked,
  UserCheck,
  Layers,
  FileSpreadsheet,
  Bell,
  User,
  LogOut,
  BookUp,
  BookDown,
  AlertTriangle
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
}

export function getRoleNavItems(role: UserRole): NavItem[] {
  switch (role) {
    case "super_admin":
      return [
        { label: "Overview", href: "/super-admin/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
        { label: "Schools", href: "/super-admin/schools", icon: <Building2 className="w-4 h-4" /> },
        { label: "Users", href: "/super-admin/users", icon: <Users className="w-4 h-4" /> },
        { label: "QR Management", href: "/super-admin/qr-management", icon: <QrCode className="w-4 h-4" /> },
        { label: "Integrity Tools", href: "/super-admin/integrity", icon: <ShieldCheck className="w-4 h-4" /> },
        { label: "Audit Log", href: "/super-admin/audit-log", icon: <History className="w-4 h-4" /> },
        { label: "Platform Settings", href: "/super-admin/settings", icon: <Settings className="w-4 h-4" /> },
      ];
    case "school_admin":
      return [
        { label: "Overview", href: "/school-admin/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
        { label: "Student Roster", href: "/school-admin/students", icon: <Users className="w-4 h-4" /> },
        { label: "Staff Roster", href: "/school-admin/staff", icon: <UserCheck className="w-4 h-4" /> },
        { label: "Book Catalogue", href: "/school-admin/books", icon: <BookOpen className="w-4 h-4" /> },
        { label: "Fine Approvals", href: "/school-admin/fines", icon: <DollarSign className="w-4 h-4" /> },
        { label: "Textbook Reports", href: "/school-admin/textbooks", icon: <FileCheck className="w-4 h-4" /> },
        { label: "Activity Log", href: "/school-admin/activity", icon: <History className="w-4 h-4" /> },
        { label: "School Settings", href: "/school-admin/settings", icon: <Settings className="w-4 h-4" /> },
      ];
    case "bookstorian":
      return [
        { label: "Today Operations", href: "/bookstorian/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
        { label: "Issue Book", href: "/bookstorian/issue", icon: <BookUp className="w-4 h-4" /> },
        { label: "Return Book", href: "/bookstorian/return", icon: <BookDown className="w-4 h-4" /> },
        { label: "Student Directory", href: "/bookstorian/students", icon: <Users className="w-4 h-4" /> },
        { label: "Book Inventory", href: "/bookstorian/books", icon: <BookOpen className="w-4 h-4" /> },
        { label: "Overdue Tracker", href: "/bookstorian/overdue", icon: <AlertTriangle className="w-4 h-4" /> },
        { label: "Fines Ledger", href: "/bookstorian/fines", icon: <DollarSign className="w-4 h-4" /> },
        { label: "Textbooks Module", href: "/bookstorian/textbooks", icon: <Layers className="w-4 h-4" /> },
        { label: "QR Tools", href: "/bookstorian/qr-tools", icon: <QrCode className="w-4 h-4" /> },
        { label: "CSV Imports", href: "/bookstorian/imports", icon: <FileSpreadsheet className="w-4 h-4" /> },
      ];
    case "staff":
      return [
        { label: "My Classes", href: "/staff/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
        { label: "Class Book Status", href: "/staff/classes", icon: <BookMarked className="w-4 h-4" /> },
        { label: "Overdue Students", href: "/staff/overdue", icon: <AlertTriangle className="w-4 h-4" /> },
        { label: "Notifications", href: "/staff/notifications", icon: <Bell className="w-4 h-4" /> },
        { label: "My Profile", href: "/staff/profile", icon: <User className="w-4 h-4" /> },
      ];
    case "student":
      return [
        { label: "My Books", href: "/student/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
        { label: "Book History", href: "/student/history", icon: <History className="w-4 h-4" /> },
        { label: "Library Catalogue", href: "/student/catalogue", icon: <BookOpen className="w-4 h-4" /> },
        { label: "Fine Centre", href: "/student/fines", icon: <DollarSign className="w-4 h-4" /> },
        { label: "My QR ID", href: "/student/qr", icon: <QrCode className="w-4 h-4" /> },
        { label: "Notifications", href: "/student/notifications", icon: <Bell className="w-4 h-4" /> },
      ];
    case "parent":
      return [
        { label: "My Children", href: "/parent/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
        { label: "Fines & Payments", href: "/parent/fines", icon: <DollarSign className="w-4 h-4" /> },
        { label: "Book History", href: "/parent/history", icon: <History className="w-4 h-4" /> },
        { label: "Notifications", href: "/parent/notifications", icon: <Bell className="w-4 h-4" /> },
        { label: "Profile & Links", href: "/parent/profile", icon: <User className="w-4 h-4" /> },
      ];
  }
}

export function SidebarNav() {
  const pathname = usePathname();
  const { currentRole, currentUser } = useRoleContext();
  const navItems = getRoleNavItems(currentRole);

  return (
    <aside className="w-64 bg-[#1E3A8A] text-white flex flex-col h-full border-r border-blue-900 shrink-0">

      {/* Brand Header */}
      <div className="p-4 border-b border-blue-900/80">
        <AmanaLogo variant="light" showTagline={false} />
        <p className="text-[10px] text-blue-200 mt-2 font-mono font-medium">{currentUser.schoolCode} Portal</p>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <div className="px-3 mb-3 text-[10px] font-bold uppercase tracking-wider text-blue-300">
          Main Navigation
        </div>
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all ${
                isActive
                  ? "bg-[#F59E0B] text-[#1E3A8A] shadow-sm"
                  : "text-blue-100 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
              {item.badge && (
                <span className="ml-auto bg-[#F59E0B] text-[#1E3A8A] text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Profile Footer */}
      <div className="p-3 border-t border-blue-900 bg-blue-950/40 flex items-center gap-3">
        <img
          src={currentUser.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"}
          alt={currentUser.name}
          className="w-9 h-9 rounded-full object-cover border-2 border-blue-600"
        />
        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-bold text-white truncate">{currentUser.name}</p>
          <p className="text-[11px] text-blue-300 truncate">{currentUser.identifier || currentUser.email}</p>
        </div>
        <Link href="/login" className="text-blue-300 hover:text-rose-400 p-1.5 rounded transition-colors">
          <LogOut className="w-4 h-4" />
        </Link>
      </div>
    </aside>
  );
}

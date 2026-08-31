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
  PlusCircle,
  Library,
  Boxes,
  Ban,
  BookUp,
  BookDown,
  BookmarkCheck,
  UserCheck,
  QrCode,
  DollarSign,
  BarChart3,
  FileSpreadsheet,
  Settings,
  LogOut,
  History,
  ShieldCheck,
  FileCheck,
  BookMarked,
  Bell,
  User,
  AlertTriangle,
  Receipt,
  Layers,
  MessageSquare,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

export function getRoleNavSections(role: UserRole): NavSection[] {
  switch (role) {
    case "bookstorian":
      return [
        {
          items: [
            { label: "Dashboard", href: "/bookstorian/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
          ]
        },
        {
          title: "BOOK OPERATIONS",
          items: [
            { label: "Book Catalogue", href: "/bookstorian/books", icon: <BookOpen className="w-4 h-4" /> },
            { label: "Add New Book", href: "/bookstorian/books/new", icon: <PlusCircle className="w-4 h-4" /> },
            { label: "Manage Copies", href: "/bookstorian/copies", icon: <Library className="w-4 h-4" /> },
            { label: "Stock Take", href: "/bookstorian/stock-take", icon: <Boxes className="w-4 h-4" /> },
            { label: "Weeding / Withdrawn", href: "/bookstorian/weeding", icon: <Ban className="w-4 h-4" /> },
          ]
        },
        {
          title: "CIRCULATION",
          items: [
            { label: "Issue Books", href: "/bookstorian/issue", icon: <BookUp className="w-4 h-4 text-emerald-400" /> },
            { label: "Return Books", href: "/bookstorian/return", icon: <BookDown className="w-4 h-4 text-amber-400" /> },
            { label: "Reservations & Holds", href: "/bookstorian/reservations", icon: <BookmarkCheck className="w-4 h-4" />, badge: "5" },
          ]
        },
        {
          title: "USERS",
          items: [
            { label: "Students", href: "/bookstorian/students", icon: <Users className="w-4 h-4" /> },
            { label: "Staff", href: "/bookstorian/staff", icon: <UserCheck className="w-4 h-4" /> },
            { label: "User Cards & QR Codes", href: "/bookstorian/qr-tools", icon: <QrCode className="w-4 h-4" /> },
          ]
        },
        {
          title: "FINES & PAYMENTS",
          items: [
            { label: "Fines Management", href: "/bookstorian/fines", icon: <DollarSign className="w-4 h-4" />, badge: "3" },
            { label: "Payment Verification", href: "/bookstorian/payments", icon: <Receipt className="w-4 h-4" /> },
          ]
        },
        {
          title: "REPORTS",
          items: [
            { label: "Library Reports", href: "/bookstorian/reports", icon: <BarChart3 className="w-4 h-4" /> },
            { label: "Export Data", href: "/bookstorian/imports", icon: <FileSpreadsheet className="w-4 h-4" /> },
          ]
        },
        {
          title: "SETTINGS",
          items: [
            { label: "Library Settings", href: "/bookstorian/settings", icon: <Settings className="w-4 h-4" /> },
          ]
        }
      ];

    case "student":
      return [
        {
          items: [
            { label: "Dashboard", href: "/student/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
          ]
        },
        {
          title: "MY BOOKS",
          items: [
            { label: "Currently Issued Books", href: "/student/books", icon: <BookOpen className="w-4 h-4" /> },
            { label: "Book History (Lifetime Record)", href: "/student/history", icon: <History className="w-4 h-4" /> },
            { label: "Overdue Items", href: "/student/overdue", icon: <AlertTriangle className="w-4 h-4 text-rose-400" />, badge: "1" },
          ]
        },
        {
          title: "LIBRARY",
          items: [
            { label: "Library Catalogue", href: "/student/catalogue", icon: <BookMarked className="w-4 h-4" /> },
            { label: "My Holds", href: "/student/holds", icon: <BookmarkCheck className="w-4 h-4" /> },
          ]
        },
        {
          title: "ACCOUNTABILITY",
          items: [
            { label: "Fine Centre", href: "/student/fines", icon: <DollarSign className="w-4 h-4" />, badge: "2" },
            { label: "Payment History", href: "/student/payments", icon: <Receipt className="w-4 h-4" /> },
          ]
        },
        {
          title: "MY IDENTITY",
          items: [
            { label: "My QR Code", href: "/student/qr", icon: <QrCode className="w-4 h-4" /> },
          ]
        },
        {
          items: [
            { label: "Notifications", href: "/student/notifications", icon: <Bell className="w-4 h-4" />, badge: "3" },
            { label: "Profile & Settings", href: "/student/profile", icon: <User className="w-4 h-4" /> },
            { label: "Help & Support", href: "/student/help", icon: <ShieldCheck className="w-4 h-4" /> },
          ]
        }
      ];

    case "super_admin":
      return [
        {
          items: [
            { label: "Overview", href: "/super-admin/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
            { label: "Schools", href: "/super-admin/schools", icon: <Building2 className="w-4 h-4" /> },
            { label: "Users", href: "/super-admin/users", icon: <Users className="w-4 h-4" /> },
            { label: "QR Management", href: "/super-admin/qr-management", icon: <QrCode className="w-4 h-4" /> },
            { label: "Integrity Tools", href: "/super-admin/integrity", icon: <ShieldCheck className="w-4 h-4" /> },
            { label: "Audit Log", href: "/super-admin/audit-log", icon: <History className="w-4 h-4" /> },
            { label: "Platform Settings", href: "/super-admin/settings", icon: <Settings className="w-4 h-4" /> },
          ]
        }
      ];

    case "school_admin":
      return [
        {
          items: [
            { label: "Overview", href: "/school-admin/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
            { label: "Student Roster", href: "/school-admin/students", icon: <Users className="w-4 h-4" /> },
            { label: "Staff Roster", href: "/school-admin/staff", icon: <UserCheck className="w-4 h-4" /> },
            { label: "Book Catalogue", href: "/school-admin/books", icon: <BookOpen className="w-4 h-4" /> },
            { label: "Fine Approvals", href: "/school-admin/fines", icon: <DollarSign className="w-4 h-4" /> },
            { label: "Textbook Reports", href: "/school-admin/textbooks", icon: <FileCheck className="w-4 h-4" /> },
            { label: "Activity Log", href: "/school-admin/activity", icon: <History className="w-4 h-4" /> },
            { label: "School Settings", href: "/school-admin/settings", icon: <Settings className="w-4 h-4" /> },
          ]
        }
      ];

    case "staff":
      return [
        {
          items: [
            { label: "Dashboard", href: "/staff/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
          ]
        },
        {
          title: "MY BOOKS",
          items: [
            { label: "My Loans", href: "/staff/loans", icon: <BookOpen className="w-4 h-4" /> },
            { label: "Loan History", href: "/staff/history", icon: <History className="w-4 h-4" /> },
            { label: "Overdue Items", href: "/staff/overdue", icon: <AlertTriangle className="w-4 h-4 text-rose-400" />, badge: "1" },
            { label: "My Holds", href: "/staff/holds", icon: <BookmarkCheck className="w-4 h-4" /> },
          ]
        },
        {
          title: "TEACHING RESOURCES",
          items: [
            { label: "Library Catalogue", href: "/staff/catalogue", icon: <BookMarked className="w-4 h-4" /> },
            { label: "Subject Resources", href: "/staff/resources", icon: <Layers className="w-4 h-4" /> },
          ]
        },
        {
          title: "ACCOUNTABILITY",
          items: [
            { label: "Fines & Payments", href: "/staff/fines", icon: <DollarSign className="w-4 h-4" />, badge: "1" },
            { label: "Payment History", href: "/staff/payments", icon: <Receipt className="w-4 h-4" /> },
          ]
        },
        {
          title: "SCHOOL",
          items: [
            { label: "My Classes", href: "/staff/classes", icon: <Users className="w-4 h-4" /> },
            { label: "Recommended Reads", href: "/staff/recommended", icon: <BookOpen className="w-4 h-4" /> },
          ]
        },
        {
          title: "ACCOUNT",
          items: [
            { label: "Profile & Settings", href: "/staff/profile", icon: <User className="w-4 h-4" /> },
            { label: "Help & Support", href: "/staff/help", icon: <ShieldCheck className="w-4 h-4" /> },
          ]
        }
      ];

    case "parent":
      return [
        {
          items: [
            { label: "Dashboard", href: "/parent/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
          ]
        },
        {
          title: "MY CHILDREN",
          items: [
            { label: "My Children", href: "/parent/children", icon: <Users className="w-4 h-4" /> },
            { label: "Their Loans", href: "/parent/loans", icon: <BookOpen className="w-4 h-4" /> },
            { label: "Their Book History", href: "/parent/history", icon: <History className="w-4 h-4" /> },
            { label: "Overdue Alerts", href: "/parent/overdue", icon: <AlertTriangle className="w-4 h-4 text-rose-400" />, badge: "2" },
          ]
        },
        {
          title: "FINES & PAYMENTS",
          items: [
            { label: "Fines Overview", href: "/parent/fines", icon: <DollarSign className="w-4 h-4" />, badge: "1" },
            { label: "Payment History", href: "/parent/payments", icon: <Receipt className="w-4 h-4" /> },
          ]
        },
        {
          title: "COMMUNICATION",
          items: [
            { label: "Notifications", href: "/parent/notifications", icon: <Bell className="w-4 h-4" />, badge: "3" },
            { label: "Messages", href: "/parent/messages", icon: <MessageSquare className="w-4 h-4" /> },
          ]
        },
        {
          title: "ACCOUNT",
          items: [
            { label: "Profile & Settings", href: "/parent/profile", icon: <User className="w-4 h-4" /> },
            { label: "Help & Support", href: "/parent/help", icon: <ShieldCheck className="w-4 h-4" /> },
          ]
        }
      ];

    default:
      return [
        {
          items: [
            { label: "Dashboard", href: `/${role}/dashboard`, icon: <LayoutDashboard className="w-4 h-4" /> },
            { label: "Catalogue", href: `/${role}/catalogue`, icon: <BookOpen className="w-4 h-4" /> },
            { label: "History", href: `/${role}/history`, icon: <History className="w-4 h-4" /> },
          ]
        }
      ];
  }
}

export function SidebarNav() {
  const pathname = usePathname();
  const { currentRole, currentUser } = useRoleContext();
  const sections = getRoleNavSections(currentRole);

  return (
    <aside className="w-64 bg-[#071536] text-white flex flex-col h-full border-r border-slate-800 shrink-0">

      {/* Brand Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <AmanaLogo variant="light" showTagline={false} />
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-4 space-y-4 overflow-y-auto font-sans">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-0.5">
            {section.title && (
              <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 mt-1">
                {section.title}
              </div>
            )}
            {section.items.map((item) => {
              const isActive = pathname === item.href || (item.href !== `/${currentRole}/dashboard` && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                    isActive
                      ? "bg-[#F59E0B] text-[#071536] font-bold shadow-md"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span className={`ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isActive ? "bg-[#071536] text-[#F59E0B]" : "bg-[#F59E0B] text-[#071536]"
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Sign Out */}
      <div className="p-4 border-t border-slate-800 bg-[#050E26]">
        <Link
          href="/login"
          className="flex items-center gap-2.5 px-3 py-2 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-xl text-xs font-bold transition-colors"
        >
          <LogOut className="w-4 h-4 text-rose-500" />
          <span>Sign Out</span>
        </Link>
      </div>

    </aside>
  );
}

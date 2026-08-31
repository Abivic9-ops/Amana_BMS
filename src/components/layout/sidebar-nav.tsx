"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRoleContext } from "@/context/role-context";
import { UserRole } from "@/lib/constants";
import { AmanaLogo } from "@/components/ui/amana-logo";
import { Button } from "@/components/ui/button";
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
  ChevronRight,
  TrendingUp,
  ShieldAlert,
  Database,
  Mail,
  CreditCard,
  Activity,
  HardDrive,
  HelpCircle,
  Headphones,
  FileCode2,
} from "lucide-react";

export interface NavSection {
  title?: string;
  items: {
    label: string;
    href: string;
    icon: React.ReactNode;
    badge?: string;
  }[];
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

export function getRoleNavSections(role: UserRole): NavSection[] {
  switch (role) {
    case "super_admin":
      return [
        {
          items: [
            { label: "Platform Overview", href: "/super-admin/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
          ]
        },
        {
          title: "SCHOOLS",
          items: [
            { label: "School Management", href: "/super-admin/schools", icon: <Building2 className="w-4 h-4" /> },
            { label: "Pending Approvals", href: "/super-admin/approvals", icon: <ShieldAlert className="w-4 h-4" />, badge: "12" },
          ]
        },
        {
          title: "USERS",
          items: [
            { label: "User Management", href: "/super-admin/users", icon: <Users className="w-4 h-4" /> },
            { label: "Bookstorian Management", href: "/super-admin/bookstorians", icon: <UserCheck className="w-4 h-4" /> },
          ]
        },
        {
          title: "IDENTITY",
          items: [
            { label: "QR Code Management", href: "/super-admin/qr-management", icon: <QrCode className="w-4 h-4" /> },
          ]
        },
        {
          title: "INTEGRITY & DATA",
          items: [
            { label: "Data & Integrity Tools", href: "/super-admin/integrity", icon: <ShieldCheck className="w-4 h-4" /> },
            { label: "Audit Log – God View", href: "/super-admin/audit-log", icon: <History className="w-4 h-4" /> },
          ]
        },
        {
          title: "PLATFORM",
          items: [
            { label: "Platform Settings", href: "/super-admin/settings", icon: <Settings className="w-4 h-4" /> },
            { label: "Email/SMS Templates", href: "/super-admin/templates", icon: <Mail className="w-4 h-4" /> },
            { label: "Subscription Tiers & Pricing", href: "/super-admin/subscriptions", icon: <CreditCard className="w-4 h-4" /> },
          ]
        },
        {
          title: "SYSTEM",
          items: [
            { label: "System Health", href: "/super-admin/system-health", icon: <Activity className="w-4 h-4" /> },
            { label: "Backup & Maintenance", href: "/super-admin/backup", icon: <HardDrive className="w-4 h-4" /> },
          ]
        },
        {
          title: "HELP & SUPPORT",
          items: [
            { label: "Help Center", href: "/super-admin/help", icon: <HelpCircle className="w-4 h-4" /> },
            { label: "Contact Support", href: "/super-admin/contact", icon: <Headphones className="w-4 h-4" /> },
          ]
        }
      ];

    case "school_admin":
      return [
        {
          items: [
            { label: "Governance Overview", href: "/school-admin/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
          ]
        },
        {
          title: "INSTITUTION",
          items: [
            { label: "School Performance", href: "/school-admin/performance", icon: <TrendingUp className="w-4 h-4" /> },
            { label: "Resource Utilization", href: "/school-admin/resources", icon: <Layers className="w-4 h-4" /> },
            { label: "Library Operations", href: "/school-admin/operations", icon: <Library className="w-4 h-4" /> },
          ]
        },
        {
          title: "ACCOUNTABILITY",
          items: [
            { label: "Fines & Fee Oversight", href: "/school-admin/fines", icon: <DollarSign className="w-4 h-4" /> },
            { label: "Approvals", href: "/school-admin/approvals", icon: <BookmarkCheck className="w-4 h-4" />, badge: "3" },
            { label: "Audit Trail", href: "/school-admin/audit", icon: <History className="w-4 h-4" /> },
          ]
        },
        {
          title: "REPORTS & INSIGHTS",
          items: [
            { label: "Analytics Dashboard", href: "/school-admin/analytics", icon: <BarChart3 className="w-4 h-4" /> },
            { label: "Reports Center", href: "/school-admin/reports", icon: <FileSpreadsheet className="w-4 h-4" /> },
            { label: "Trends & Benchmarks", href: "/school-admin/trends", icon: <TrendingUp className="w-4 h-4" /> },
          ]
        },
        {
          title: "COMMUNICATION",
          items: [
            { label: "Announcements", href: "/school-admin/announcements", icon: <Bell className="w-4 h-4" /> },
            { label: "Feedback & Requests", href: "/school-admin/feedback", icon: <MessageSquare className="w-4 h-4" /> },
          ]
        },
        {
          title: "SETTINGS",
          items: [
            { label: "Governance Settings", href: "/school-admin/settings", icon: <Settings className="w-4 h-4" /> },
            { label: "Users & Roles", href: "/school-admin/users", icon: <UserCheck className="w-4 h-4" /> },
          ]
        }
      ];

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
  const { currentRole } = useRoleContext();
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

      {/* Institution BOG Badge (School Admin only) */}
      {currentRole === "school_admin" && (
        <div className="p-4 border-t border-slate-800 bg-[#050E26] mx-3 my-2 rounded-xl border border-slate-800/80 space-y-3">
          <div className="flex items-center gap-3">
            {/* Small Gold Shield Outline */}
            <div className="w-8 h-9 border border-[#F59E0B] rounded-b-full flex items-center justify-center shrink-0">
              <Building2 className="w-4 h-4 text-[#F59E0B]" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold text-white truncate">Green Hills Academy</p>
              <p className="text-[9px] text-slate-400 font-bold uppercase truncate">Board of Governors</p>
            </div>
          </div>
          <div className="text-[10px] bg-white/5 border border-white/10 rounded-lg p-2 flex justify-between items-center text-slate-300">
            <span>Academic Term</span>
            <span className="font-bold text-white font-mono">Term 2, 2026</span>
          </div>
          <Link href="/school-admin/profile">
            <Button size="sm" variant="ghost" className="w-full text-[10px] font-bold h-7 hover:bg-white/5 hover:text-white border border-slate-800 text-slate-300 justify-between rounded-lg">
              <span>View Institution Profile</span>
              <ChevronRight className="w-3 h-3 text-[#F59E0B]" />
            </Button>
          </Link>
        </div>
      )}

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

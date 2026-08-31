"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AuthenticatedLayout } from "@/components/layout/authenticated-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Building2,
  Users,
  BookOpen,
  DollarSign,
  CreditCard,
  TrendingUp,
  Activity,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  Bell,
  Radio,
  Clock,
  ChevronDown,
  RefreshCw,
  Search,
  Layers,
  FileSpreadsheet,
  BarChart3,
  Server,
  Database,
  HardDrive,
  Mail,
  Lock,
  Flag,
  Plus,
} from "lucide-react";

export default function SuperAdminDashboardPage() {
  const [growthFilter, setGrowthFilter] = useState<"7D" | "30D" | "90D" | "12M">("30D");
  const [revenueFilter, setRevenueFilter] = useState<"7D" | "30D" | "90D" | "12M">("30D");

  return (
    <AuthenticatedLayout>
      <div className="space-y-6">

        {/* ─── TOP PLATFORM CONTROL BAR ─────────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 bg-slate-950 text-white font-black text-xs rounded-lg uppercase tracking-wider">
              SUPER ADMIN
            </span>

            {/* School Selector Dropdown */}
            <div className="relative">
              <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl border border-slate-300 transition-colors">
                <Building2 className="w-4 h-4 text-[#1D4ED8]" />
                <span>All Schools (Platform View)</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" className="h-9 text-xs font-bold border-slate-300 text-slate-700 hover:bg-slate-50 rounded-xl gap-2">
              <Bell className="w-3.5 h-3.5 text-rose-500" />
              Platform Alerts
              <span className="bg-rose-500 text-white text-[9px] font-extrabold px-1.5 py-0.2 rounded-full">1</span>
            </Button>

            <Button className="h-9 text-xs font-bold bg-[#F59E0B] hover:bg-amber-400 text-[#071536] rounded-xl gap-2 shadow-sm">
              <Radio className="w-3.5 h-3.5" />
              Broadcast
            </Button>

            <div className="h-6 w-px bg-slate-200 hidden sm:block" />

            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-[11px] font-bold text-slate-700">
              <span>System Time:</span>
              <span className="font-mono text-slate-900">20 May 2026, 10:30 AM EAT</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse ml-1" />
              <span className="text-emerald-600 font-extrabold">Live</span>
            </div>
          </div>
        </div>


        {/* ─── HEADER GREETING ─────────────────────────────────────────────── */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            Welcome back, Victor! 👋
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Here's the real-time overview of your platform.
          </p>
        </div>


        {/* ─── TOP 6 METRIC CARDS ───────────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">

          {/* Total Schools */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-3.5 space-y-2">
              <div className="p-2 w-fit rounded-xl bg-emerald-50 text-emerald-600">
                <Building2 className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900 tracking-tight">256</div>
                <div className="text-[10px] font-bold text-slate-500 mt-0.5">Total Schools</div>
              </div>
              <p className="text-[9px] font-bold text-emerald-600">↑ 18 this month</p>
            </CardContent>
          </Card>

          {/* Total Students */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-3.5 space-y-2">
              <div className="p-2 w-fit rounded-xl bg-blue-50 text-blue-600">
                <Users className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900 tracking-tight">125,568</div>
                <div className="text-[10px] font-bold text-slate-500 mt-0.5">Total Students</div>
              </div>
              <p className="text-[9px] font-bold text-emerald-600">↑ 3,245 this month</p>
            </CardContent>
          </Card>

          {/* Total Books */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-3.5 space-y-2">
              <div className="p-2 w-fit rounded-xl bg-indigo-50 text-indigo-600">
                <BookOpen className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900 tracking-tight">498,742</div>
                <div className="text-[10px] font-bold text-slate-500 mt-0.5">Total Books</div>
              </div>
              <p className="text-[9px] font-bold text-emerald-600">↑ 7,682 this month</p>
            </CardContent>
          </Card>

          {/* Fines Raised */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-3.5 space-y-2">
              <div className="p-2 w-fit rounded-xl bg-amber-50 text-amber-600">
                <DollarSign className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-lg font-black text-slate-900 tracking-tight font-mono">KES 9.45M</div>
                <div className="text-[10px] font-bold text-slate-500 mt-0.5">Fines Raised</div>
              </div>
              <p className="text-[9px] font-bold text-emerald-600">↑ 12.4% vs last month</p>
            </CardContent>
          </Card>

          {/* Fines Collected */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-3.5 space-y-2">
              <div className="p-2 w-fit rounded-xl bg-green-50 text-green-600">
                <CreditCard className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-lg font-black text-slate-900 tracking-tight font-mono">KES 6.78M</div>
                <div className="text-[10px] font-bold text-slate-500 mt-0.5">Fines Collected</div>
              </div>
              <p className="text-[9px] font-bold text-emerald-600">↑ 11.2% vs last month</p>
            </CardContent>
          </Card>

          {/* Subscription Revenue */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-3.5 space-y-2">
              <div className="p-2 w-fit rounded-xl bg-purple-50 text-purple-600">
                <TrendingUp className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-lg font-black text-slate-900 tracking-tight font-mono">KES 3.12M</div>
                <div className="text-[10px] font-bold text-slate-500 mt-0.5">Subscription Revenue</div>
              </div>
              <p className="text-[9px] font-bold text-emerald-600">↑ 15.7% vs last month</p>
            </CardContent>
          </Card>

        </div>


        {/* ─── ROW 2: GROWTH OVERVIEW, SCHOOL STATUS, SYSTEM HEALTH ──────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">

          {/* Platform Growth Overview Chart (Span 6/12) */}
          <Card className="lg:col-span-6 border border-slate-200 shadow-xs p-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-xs font-bold text-slate-800">Platform Growth Overview</h3>
                </div>
                <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-[10px] font-bold text-slate-600">
                  {(["7D", "30D", "90D", "12M"] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setGrowthFilter(f)}
                      className={`px-2 py-0.5 rounded-md transition-colors ${
                        growthFilter === f ? "bg-[#1D4ED8] text-white" : "hover:text-slate-900"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chart Legend */}
              <div className="flex flex-wrap gap-4 text-[10px] font-bold text-slate-600">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Schools</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Students</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Books</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Revenue (KES)</span>
              </div>

              {/* Multi-Line Graph Visual */}
              <div className="relative h-44 w-full pt-2">
                <svg viewBox="0 0 400 150" className="w-full h-full">
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="400" y2="20" stroke="#F1F5F9" strokeWidth="1" />
                  <line x1="0" y1="60" x2="400" y2="60" stroke="#F1F5F9" strokeWidth="1" />
                  <line x1="0" y1="100" x2="400" y2="100" stroke="#F1F5F9" strokeWidth="1" />

                  {/* Revenue Line (Orange) */}
                  <path d="M0 110 Q80 100 160 90 T320 60 T400 45" fill="none" stroke="#F59E0B" strokeWidth="2.5" />

                  {/* Books Line (Purple) */}
                  <path d="M0 90 Q80 75 160 65 T320 40 T400 30" fill="none" stroke="#A855F7" strokeWidth="2.5" />

                  {/* Students Line (Blue) */}
                  <path d="M0 60 Q80 40 160 30 T320 20 T400 15" fill="none" stroke="#3B82F6" strokeWidth="2.5" />

                  {/* Schools Line (Green) */}
                  <path d="M0 130 Q80 128 160 126 T320 124 T400 120" fill="none" stroke="#10B981" strokeWidth="2.5" />
                </svg>

                {/* X Axis Labels */}
                <div className="flex justify-between text-[9px] font-bold text-slate-400 pt-1">
                  <span>22 Apr</span>
                  <span>29 Apr</span>
                  <span>6 May</span>
                  <span>13 May</span>
                  <span>20 May</span>
                </div>
              </div>
            </div>
          </Card>

          {/* School Status Overview Donut (Span 3/12) */}
          <Card className="lg:col-span-3 border border-slate-200 shadow-xs p-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-xs font-bold text-slate-800">School Status Overview</h3>
              </div>

              {/* Donut Graphic */}
              <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#F1F5F9" strokeWidth="3" />
                  {/* Active 77.3% */}
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10B981" strokeWidth="3.5"
                    strokeDasharray="77.3 22.7" strokeDashoffset="0" />
                  {/* Pending 12.5% */}
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#F59E0B" strokeWidth="3.5"
                    strokeDasharray="12.5 87.5" strokeDashoffset="-77.3" />
                  {/* Suspended 7.0% */}
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#EF4444" strokeWidth="3.5"
                    strokeDasharray="7.0 93.0" strokeDashoffset="-89.8" />
                  {/* Trial 3.1% */}
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#3B82F6" strokeWidth="3.5"
                    strokeDasharray="3.1 96.9" strokeDashoffset="-96.8" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-slate-900 leading-none">256</span>
                  <span className="text-[8px] text-slate-400 uppercase font-bold mt-1 leading-none">Total Schools</span>
                </div>
              </div>

              {/* Legend List */}
              <div className="space-y-1.5 text-[10px] font-semibold text-slate-600">
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Active</span>
                  <span className="font-bold text-slate-800">198 (77.3%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500" /> Pending</span>
                  <span className="font-bold text-slate-800">32 (12.5%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-500" /> Suspended</span>
                  <span className="font-bold text-slate-800">18 (7.0%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500" /> Trial</span>
                  <span className="font-bold text-slate-800">8 (3.1%)</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 text-center">
              <Link href="/super-admin/schools" className="text-[11px] font-bold text-blue-600 hover:underline">View all schools →</Link>
            </div>
          </Card>

          {/* System Health (Span 3/12) */}
          <Card className="lg:col-span-3 border border-slate-200 shadow-xs p-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-xs font-bold text-slate-800">System Health</h3>
              </div>

              <div className="space-y-2 text-[10px] font-semibold text-slate-700">
                {[
                  { name: "Database" },
                  { name: "API Services" },
                  { name: "QR Code Service" },
                  { name: "Payment Gateway" },
                  { name: "Email Service" },
                  { name: "Storage Service" },
                ].map(({ name }) => (
                  <div key={name} className="flex justify-between items-center">
                    <span>{name}</span>
                    <span className="text-emerald-600 font-bold flex items-center gap-1">
                      Healthy <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <div className="p-2 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                <p className="text-[10px] font-bold text-emerald-800">Overall Status: All Systems Operational</p>
              </div>
            </div>
          </Card>

        </div>


        {/* ─── ROW 3: APPROVALS, SUSPENDED SCHOOLS, LIVE ACTIVITY ──────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-6">

          {/* Recent School Approvals (Span 4/12) */}
          <Card className="lg:col-span-4 border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-xs font-bold text-slate-800">Recent School Approvals</h3>
              <Link href="/super-admin/approvals" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                { name: "Greenwood Academy", loc: "Nairobi", status: "Pending", date: "20 May 2026" },
                { name: "Riverside High School", loc: "Mombasa", status: "Pending", date: "20 May 2026" },
                { name: "Elimu Bright School", loc: "Kisumu", status: "Pending", date: "19 May 2026" },
                { name: "Sunrise Secondary", loc: "Nakuru", status: "Pending", date: "19 May 2026" },
                { name: "St. Joseph Academy", loc: "Eldoret", status: "Pending", date: "18 May 2026" },
              ].map(({ name, loc, status, date }) => (
                <div key={name} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <div>
                    <p className="font-bold text-slate-900 text-[11px]">{name}</p>
                    <p className="text-[9px] text-slate-400 font-medium">{loc}</p>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-amber-50 text-amber-700 hover:bg-amber-50 border border-amber-200 text-[9px] font-bold px-1.5 py-0">
                      {status}
                    </Badge>
                    <p className="text-[9px] text-slate-400 font-mono mt-0.5">{date}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-2 text-center">
              <Link href="/super-admin/approvals" className="text-[11px] font-bold text-blue-600 hover:underline">Manage Pending Approvals →</Link>
            </div>
          </Card>

          {/* Recent Suspended Schools (Span 4/12) */}
          <Card className="lg:col-span-4 border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-xs font-bold text-slate-800">Recent Suspended Schools</h3>
              <Link href="/super-admin/schools" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                { name: "Legacy High School", reason: "Policy Violation", date: "19 May 2026" },
                { name: "Excellence College", reason: "Payment Default", date: "18 May 2026" },
                { name: "Bright Future Academy", reason: "Multiple Offenses", date: "18 May 2026" },
                { name: "Topline Secondary", reason: "Data Integrity", date: "17 May 2026" },
                { name: "Victory School", reason: "Abuse Reports", date: "17 May 2026" },
              ].map(({ name, reason, date }) => (
                <div key={name} className="flex items-center justify-between p-2 rounded-lg bg-rose-50/50 border border-rose-100">
                  <div>
                    <p className="font-bold text-slate-900 text-[11px]">{name}</p>
                    <p className="text-[9px] text-rose-600 font-semibold">{reason}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-slate-400 font-mono">{date}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-2 text-center">
              <Link href="/super-admin/schools" className="text-[11px] font-bold text-blue-600 hover:underline">Manage Suspended Schools →</Link>
            </div>
          </Card>

          {/* Live Platform Activity (Span 4/12) */}
          <Card className="lg:col-span-4 border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-xs font-bold text-slate-800">Live Platform Activity</h3>
              <Link href="/super-admin/audit-log" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
            </div>

            <div className="space-y-3 text-[10px] font-medium text-slate-700">
              <div className="flex items-start justify-between gap-2">
                <div className="flex gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500 mt-1 shrink-0" />
                  <div>
                    <p className="font-bold text-slate-900">New book issued in Nairobi Academy</p>
                    <p className="text-[9px] text-slate-400">Book: Principles of Physics</p>
                  </div>
                </div>
                <span className="text-slate-400 font-mono shrink-0">2m ago</span>
              </div>

              <div className="flex items-start justify-between gap-2">
                <div className="flex gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1 shrink-0" />
                  <div>
                    <p className="font-bold text-slate-900">Fine collected in St. Mary's School</p>
                    <p className="text-[9px] text-slate-400">KES 1,250 collected</p>
                  </div>
                </div>
                <span className="text-slate-400 font-mono shrink-0">4m ago</span>
              </div>

              <div className="flex items-start justify-between gap-2">
                <div className="flex gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500 mt-1 shrink-0" />
                  <div>
                    <p className="font-bold text-slate-900">School application submitted</p>
                    <p className="text-[9px] text-slate-400">Greenwood Academy</p>
                  </div>
                </div>
                <span className="text-slate-400 font-mono shrink-0">6m ago</span>
              </div>

              <div className="flex items-start justify-between gap-2">
                <div className="flex gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500 mt-1 shrink-0" />
                  <div>
                    <p className="font-bold text-slate-900">Bookstorian flagged</p>
                    <p className="text-[9px] text-slate-400">John Mwangi – Legacy High School</p>
                  </div>
                </div>
                <span className="text-slate-400 font-mono shrink-0">10m ago</span>
              </div>

              <div className="flex items-start justify-between gap-2">
                <div className="flex gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 mt-1 shrink-0" />
                  <div>
                    <p className="font-bold text-slate-900">Bulk books imported</p>
                    <p className="text-[9px] text-slate-400">125 books added to Riverside High</p>
                  </div>
                </div>
                <span className="text-slate-400 font-mono shrink-0">11m ago</span>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-2 text-center">
              <Link href="/super-admin/audit-log" className="text-[11px] font-bold text-blue-600 hover:underline">View Full Activity Log →</Link>
            </div>
          </Card>

        </div>


        {/* ─── ROW 4: REVENUE, TOP 5 SCHOOLS, DATA INTEGRITY ─────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-6">

          {/* Revenue Overview (Span 4/12) */}
          <Card className="lg:col-span-4 border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-xs font-bold text-slate-800">Revenue Overview (KES)</h3>
              <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-[9px] font-bold text-slate-600">
                {(["7D", "30D", "90D", "12M"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setRevenueFilter(f)}
                    className={`px-1.5 py-0.5 rounded-md transition-colors ${
                      revenueFilter === f ? "bg-[#1D4ED8] text-white" : "hover:text-slate-900"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs border-b border-slate-100 pb-3">
              <div>
                <p className="text-[9px] font-bold text-slate-400 uppercase">Total Revenue</p>
                <p className="font-bold text-slate-900 font-mono">KES 3.12M</p>
                <p className="text-[8px] font-bold text-emerald-600">↑ 15.7%</p>
              </div>
              <div>
                <p className="text-[9px] font-bold text-slate-400 uppercase">Paid</p>
                <p className="font-bold text-slate-900 font-mono">KES 2.98M</p>
                <p className="text-[8px] font-bold text-emerald-600">↑ 16.9%</p>
              </div>
              <div>
                <p className="text-[9px] font-bold text-slate-400 uppercase">Refunds</p>
                <p className="font-bold text-slate-900 font-mono">KES 140K</p>
                <p className="text-[8px] font-bold text-rose-600">↓ 4.2%</p>
              </div>
            </div>

            {/* Bar Chart Visual */}
            <div className="flex items-end justify-between gap-2 h-28 pt-2">
              {[
                { r: 70, p: 65, ref: 10 },
                { r: 85, p: 80, ref: 12 },
                { r: 75, p: 70, ref: 8 },
                { r: 90, p: 85, ref: 15 },
                { r: 95, p: 90, ref: 9 },
              ].map((bar, i) => (
                <div key={i} className="flex-1 flex items-end justify-center gap-1 h-full">
                  <div className="w-2 rounded-t-xs bg-blue-500" style={{ height: `${bar.r}%` }} />
                  <div className="w-2 rounded-t-xs bg-emerald-500" style={{ height: `${bar.p}%` }} />
                  <div className="w-2 rounded-t-xs bg-amber-500" style={{ height: `${bar.ref}%` }} />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[9px] font-bold text-slate-400">
              <span>22 Apr</span>
              <span>29 Apr</span>
              <span>6 May</span>
              <span>13 May</span>
              <span>20 May</span>
            </div>
          </Card>

          {/* Top 5 Schools by Active Students (Span 4/12) */}
          <Card className="lg:col-span-4 border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-xs font-bold text-slate-800">Top 5 Schools by Active Students</h3>
              <Link href="/super-admin/schools" className="text-[11px] font-bold text-blue-600 hover:underline">View report</Link>
            </div>

            <div className="space-y-2 text-xs">
              {[
                { name: "Nairobi Academy", count: "8,562", growth: "↑ 5.4%" },
                { name: "Greenspan School", count: "6,842", growth: "↑ 3.1%" },
                { name: "Riverside High School", count: "5,732", growth: "↑ 7.2%" },
                { name: "St. Mary's School", count: "4,985", growth: "↑ 2.8%" },
                { name: "Sunrise Secondary", count: "4,125", growth: "↑ 1.9%" },
              ].map(({ name, count, growth }) => (
                <div key={name} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="font-bold text-slate-900">{name}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-slate-700 font-semibold">{count}</span>
                    <span className="text-[10px] font-bold text-emerald-600">{growth}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Data Integrity Summary (Span 4/12) */}
          <Card className="lg:col-span-4 border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-xs font-bold text-slate-800">Data Integrity Summary</h3>
              <Link href="/super-admin/integrity" className="text-[11px] font-bold text-blue-600 hover:underline">View details</Link>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-center">
              <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50">
                <p className="text-[9px] font-bold text-slate-400 uppercase">Checks Run</p>
                <p className="text-xl font-black text-slate-900 mt-0.5">1,245</p>
                <p className="text-[8px] font-semibold text-slate-400">Last 7 days</p>
              </div>

              <div className="p-2.5 rounded-xl border border-amber-200 bg-amber-50/50">
                <p className="text-[9px] font-bold text-amber-700 uppercase">Warnings</p>
                <p className="text-xl font-black text-amber-600 mt-0.5">28</p>
                <p className="text-[8px] font-semibold text-amber-600">Requires Attention</p>
              </div>

              <div className="p-2.5 rounded-xl border border-rose-200 bg-rose-50/50">
                <p className="text-[9px] font-bold text-rose-700 uppercase">Errors</p>
                <p className="text-xl font-black text-rose-600 mt-0.5">6</p>
                <p className="text-[8px] font-semibold text-rose-600">Critical</p>
              </div>

              <div className="p-2.5 rounded-xl border border-emerald-200 bg-emerald-50/50">
                <p className="text-[9px] font-bold text-emerald-700 uppercase">Auto-Fixes</p>
                <p className="text-xl font-black text-emerald-600 mt-0.5">142</p>
                <p className="text-[8px] font-semibold text-emerald-600">Completed</p>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-3 space-y-2 text-[10px]">
              <div className="flex justify-between text-slate-500 font-medium">
                <span>Last Integrity Check:</span>
                <span className="font-bold text-slate-800 font-mono">20 May 2026, 10:30 AM</span>
              </div>
              <div className="flex justify-between text-slate-500 font-medium">
                <span>Next Scheduled:</span>
                <span className="font-bold text-slate-800 font-mono">20 May 2026, 04:30 PM</span>
              </div>

              <Button className="w-full h-9 bg-[#071536] hover:bg-slate-900 text-white font-bold text-xs rounded-xl gap-2 mt-1 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                Run Integrity Check
              </Button>
            </div>
          </Card>

        </div>


        {/* ─── FOOTER ──────────────────────────────────────────────────────── */}
        <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 font-medium">
          <div>© 2026 Amana Book Management System. All rights reserved.</div>
          <div className="flex items-center gap-4 text-[11px]">
            <Link href="/privacy" className="hover:text-slate-900 transition-colors">Privacy Policy</Link>
            <span>|</span>
            <Link href="/terms" className="hover:text-slate-900 transition-colors">Terms of Use</Link>
            <span>|</span>
            <Link href="/help" className="hover:text-slate-900 transition-colors">Help Center</Link>
          </div>
        </div>

      </div>
    </AuthenticatedLayout>
  );
}

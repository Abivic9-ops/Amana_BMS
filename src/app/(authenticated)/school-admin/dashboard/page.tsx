"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AuthenticatedLayout } from "@/components/layout/authenticated-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users,
  BookOpen,
  AlertTriangle,
  Trophy,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Download,
  CheckCircle2,
  Clock,
  Search,
  History,
  Bell,
  MessageSquare,
  Calendar,
  Info,
  RefreshCw,
  CreditCard,
  Plus,
  ShieldAlert,
  BookMarked,
  HelpCircle,
  Layers,
  BookCheck,
  TrendingUp,
  BarChart3,
  ShieldCheck,
  FileSpreadsheet,
  Settings,
  XCircle,
  Gavel,
} from "lucide-react";

export default function SchoolAdminDashboardPage() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <AuthenticatedLayout>
      <div className="space-y-6">

        {/* ─── HEADER ROW & GOVERNANCE PRINCIPLE ──────────────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              Good afternoon, Dr. Samuel 👋
            </h1>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Here's the governance overview for <span className="text-[#1D4ED8] font-bold">Green Hills Academy</span>.
            </p>
          </div>

          {/* Motto Quote */}
          <div className="bg-[#FFFDF5] border-l-4 border-[#1D4ED8] border border-blue-200/60 rounded-xl p-4 max-w-sm shadow-xs">
            <p className="text-xs font-semibold text-slate-800 italic leading-relaxed">
              "Governance is not about power, but about responsibility, transparency and impact."
            </p>
            <p className="text-[11px] font-bold text-[#1D4ED8] mt-0.5">— Amana Governance Principle</p>
          </div>
        </div>


        {/* ─── TOP 5 METRIC CARDS ───────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">

          {/* Total Students */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-4 space-y-3">
              <div className="p-2 w-fit rounded-xl bg-green-50 text-green-600">
                <Users className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900 tracking-tight">1,248</div>
                <div className="text-[10px] font-bold text-slate-500 mt-0.5">Total Students</div>
              </div>
              <div className="flex items-center justify-between text-[10px] font-bold text-green-600">
                <span>↑ 4.8% vs last term</span>
                <ArrowRight className="w-3 h-3 text-[#1D4ED8]" />
              </div>
            </CardContent>
          </Card>

          {/* Books in Library */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-4 space-y-3">
              <div className="p-2 w-fit rounded-xl bg-blue-50 text-blue-600">
                <BookOpen className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900 tracking-tight">4,356</div>
                <div className="text-[10px] font-bold text-slate-500 mt-0.5">Books in Library</div>
              </div>
              <div className="flex items-center justify-between text-[10px] font-bold text-blue-600">
                <span>↑ 7.3% vs last term</span>
                <ArrowRight className="w-3 h-3 text-[#1D4ED8]" />
              </div>
            </CardContent>
          </Card>

          {/* Books Currently Issued */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-4 space-y-3">
              <div className="p-2 w-fit rounded-xl bg-amber-50 text-amber-600">
                <Layers className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900 tracking-tight">528</div>
                <div className="text-[10px] font-bold text-slate-500 mt-0.5">Books Currently Issued</div>
              </div>
              <div className="flex items-center justify-between text-[10px] font-bold text-amber-600">
                <span>↑ 3.1% vs last term</span>
                <ArrowRight className="w-3 h-3 text-[#1D4ED8]" />
              </div>
            </CardContent>
          </Card>

          {/* Overdue Items */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-4 space-y-3">
              <div className="p-2 w-fit rounded-xl bg-rose-50 text-rose-600">
                <AlertTriangle className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-2xl font-black text-rose-600 tracking-tight">47</div>
                <div className="text-[10px] font-bold text-slate-500 mt-0.5">Overdue Items</div>
              </div>
              <div className="flex items-center justify-between text-[10px] font-bold text-rose-600">
                <span>↑ 12.5% vs last term</span>
                <ArrowRight className="w-3 h-3 text-[#1D4ED8]" />
              </div>
            </CardContent>
          </Card>

          {/* Total Outstanding Fines */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-4 space-y-3">
              <div className="p-2 w-fit rounded-xl bg-purple-50 text-purple-600">
                <DollarSign className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900 tracking-tight">KES 18,750</div>
                <div className="text-[10px] font-bold text-slate-500 mt-0.5">Total Outstanding Fines</div>
              </div>
              <div className="flex items-center justify-between text-[10px] font-bold text-purple-600">
                <span>↓ 6.2% vs last term</span>
                <ArrowRight className="w-3 h-3 text-[#1D4ED8]" />
              </div>
            </CardContent>
          </Card>

        </div>


        {/* ─── ROW 2: GOVERNANCE CAROUSEL & PENDING APPROVALS ──────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Hero Banner (Span 8/12) */}
          <div className="lg:col-span-8 bg-[#071536] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden min-h-[220px] shadow-lg border border-slate-800">

            {/* Background Gavel & Shield Graphic */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-25 pointer-events-none hidden sm:flex items-center gap-4">
              <div className="relative flex items-center">
                <div className="w-24 h-28 border-4 border-[#F59E0B] rounded-b-full flex items-center justify-center relative bg-[#071536] shrink-0">
                  <BookOpen className="w-10 h-10 text-[#F59E0B]" />
                </div>
                <Gavel className="w-16 h-16 text-slate-400 rotate-45 -ml-8 shrink-0" strokeWidth={1.5} />
              </div>
            </div>

            {/* Controls */}
            <button
              onClick={() => setActiveSlide((p) => (p === 0 ? 3 : p - 1))}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition z-20"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveSlide((p) => (p === 3 ? 0 : p + 1))}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition z-20"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Content */}
            <div className="relative z-10 space-y-4 max-w-lg px-6 my-auto">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F59E0B]">
                Governance at a Glance
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Real-time visibility into library performance, resources, accountability and student impact.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/school-admin/performance">
                  <Button className="bg-[#F59E0B] hover:bg-[#ffb129] text-[#071536] font-bold text-xs px-5 h-9 rounded-xl shadow-md">
                    View Full Performance Report
                  </Button>
                </Link>
                <Link href="/school-admin/analytics">
                  <Button variant="outline" className="border-slate-500 text-white hover:bg-white/10 font-semibold text-xs px-5 h-9 rounded-xl">
                    Explore Analytics
                  </Button>
                </Link>
              </div>
            </div>

            {/* Dots */}
            <div className="relative z-10 flex justify-center gap-1.5 pt-4">
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className={`h-2 rounded-full transition-all ${activeSlide === i ? "bg-[#F59E0B] w-5" : "bg-slate-600 w-2"}`}
                />
              ))}
            </div>
          </div>

          {/* Pending Approvals (Span 4/12) */}
          <Card className="lg:col-span-4 border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
            <div className="space-y-4 flex-1">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <span className="text-xs font-bold text-slate-800">Pending Approvals</span>
                <Link href="/school-admin/approvals" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
              </div>

              <div className="space-y-3.5">
                {/* Approval 1 */}
                <div className="flex items-start gap-2.5 text-xs">
                  <div className="p-1.5 rounded-lg bg-amber-50 text-amber-600 shrink-0">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="font-bold text-slate-800">Fine Waiver Request</p>
                    <p className="text-[10px] text-slate-500">Kevin Wanjiru (Form 2A)</p>
                    <p className="text-[10px] text-slate-400 font-mono">2h ago</p>
                  </div>
                  <div className="text-right space-y-1.5 shrink-0">
                    <p className="font-bold text-slate-900 font-mono">KES 150</p>
                    <div className="flex gap-1">
                      <Button size="sm" className="h-6 text-[9px] font-bold border-green-500 text-green-600 hover:bg-green-50 rounded bg-white hover:text-green-700 px-2 border">Approve</Button>
                      <Button size="sm" className="h-6 text-[9px] font-bold border-rose-500 text-rose-600 hover:bg-rose-50 rounded bg-white hover:text-rose-700 px-2 border">Reject</Button>
                    </div>
                  </div>
                </div>

                {/* Approval 2 */}
                <div className="flex items-start gap-2.5 text-xs">
                  <div className="p-1.5 rounded-lg bg-rose-50 text-rose-600 shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="font-bold text-slate-800">Damaged Book Write-off</p>
                    <p className="text-[10px] text-slate-500">Atlas of World History</p>
                    <p className="text-[10px] text-slate-400 font-mono">5h ago</p>
                  </div>
                  <div className="text-right space-y-1.5 shrink-0">
                    <p className="font-bold text-slate-900 font-mono">KES 500</p>
                    <div className="flex gap-1">
                      <Button size="sm" className="h-6 text-[9px] font-bold border-green-500 text-green-600 hover:bg-green-50 rounded bg-white hover:text-green-700 px-2 border">Approve</Button>
                      <Button size="sm" className="h-6 text-[9px] font-bold border-rose-500 text-rose-600 hover:bg-rose-50 rounded bg-white hover:text-rose-700 px-2 border">Reject</Button>
                    </div>
                  </div>
                </div>

                {/* Approval 3 */}
                <div className="flex items-start gap-2.5 text-xs border-t border-slate-100 pt-3">
                  <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="font-bold text-slate-800 font-sans">New Book Procurement</p>
                    <p className="text-[10px] text-slate-500 font-medium">25 titles · KES 45,000</p>
                    <p className="text-[10px] text-slate-400 font-mono">1d ago</p>
                  </div>
                  <div className="shrink-0 flex items-center">
                    <Button size="sm" className="h-6 text-[9px] font-bold border-blue-500 text-[#1D4ED8] hover:bg-blue-50 rounded bg-white hover:text-blue-700 px-3 border">Review</Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>

        </div>


        {/* ─── ROW 3: UTILIZATION, FINES OVERVIEW, TOP CLASSES, STATUS ────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">

          {/* Library Utilization Donut Chart (Span 3/12) */}
          <Card className="lg:col-span-3 border border-slate-200 shadow-xs p-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h3 className="text-xs font-bold text-slate-800">Library Utilization (This Term)</h3>
                <Link href="/school-admin/reports" className="text-[10px] font-bold text-blue-600 hover:underline">View report</Link>
              </div>

              {/* SVG Donut Visual */}
              <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                  {/* Outer circle track */}
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#F1F5F9" strokeWidth="3" />
                  {/* Segment: Actively Issued (73%) */}
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#1D4ED8" strokeWidth="3"
                    strokeDasharray="73 27" strokeDashoffset="0" />
                  {/* Segment: Available (18%) */}
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10B981" strokeWidth="3"
                    strokeDasharray="18 82" strokeDashoffset="-73" />
                  {/* Segment: Reserved (6%) */}
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#F59E0B" strokeWidth="3"
                    strokeDasharray="6 94" strokeDashoffset="-91" />
                  {/* Segment: Lost (3%) */}
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#EF4444" strokeWidth="3"
                    strokeDasharray="3 97" strokeDashoffset="-97" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-black text-slate-900 leading-none">73%</span>
                  <span className="text-[8px] text-slate-400 uppercase font-bold mt-1 leading-none">Utilization</span>
                </div>
              </div>

              {/* Legends list */}
              <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-[10px] font-semibold text-slate-600">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8]" />
                  <span>Actively Issued <b className="text-slate-800">73%</b></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                  <span>Available <b className="text-slate-800">18%</b></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                  <span>Reserved <b className="text-slate-800">6%</b></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                  <span>Lost/Damaged <b className="text-slate-800">3%</b></span>
                </div>
              </div>
            </div>
          </Card>

          {/* Fines Overview (Span 3/12) */}
          <Card className="lg:col-span-3 border border-slate-200 shadow-xs p-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h3 className="text-xs font-bold text-slate-800">Fines Overview (This Term)</h3>
                <Link href="/school-admin/fines" className="text-[10px] font-bold text-blue-600 hover:underline">View details</Link>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Total Outstanding</p>
                  <p className="text-2xl font-black text-rose-600 font-mono">KES 18,750</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-1 text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Total Fines Raised</span>
                    <p className="font-bold text-slate-800 mt-0.5 font-mono">KES 32,500</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Total Paid</span>
                    <p className="font-bold text-slate-800 mt-0.5 font-mono">KES 13,750</p>
                  </div>
                </div>

                <div className="space-y-1 pt-2 border-t border-slate-100">
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                    <span>42% Collection Rate</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="w-[42%] h-full bg-[#1D4ED8] rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Top Overdue Classes (Span 2/12) */}
          <Card className="lg:col-span-2 border border-slate-200 shadow-xs p-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-xs font-bold text-slate-800">Top Overdue Classes</h3>
                <Link href="/school-admin/trends" className="text-[10px] font-bold text-blue-600 hover:underline">View all</Link>
              </div>

              <div className="space-y-3 text-[11px] font-semibold text-slate-800">
                {[
                  { name: "Form 2A", count: 14, color: "bg-rose-500", pct: 100 },
                  { name: "Form 1B", count: 9, color: "bg-amber-500", pct: 64 },
                  { name: "Form 3C", count: 6, color: "bg-yellow-500", pct: 43 },
                  { name: "Form 4A", count: 4, color: "bg-emerald-500", pct: 28 },
                ].map(({ name, count, color, pct }) => (
                  <div key={name} className="space-y-1">
                    <div className="flex justify-between items-center text-[10px]">
                      <span>{name}</span>
                      <span className="font-bold text-slate-600">{count} overdue</span>
                    </div>
                    <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Recent Activity (Span 2/12) */}
          <Card className="lg:col-span-2 border border-slate-200 shadow-xs p-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-xs font-bold text-slate-800">Recent Activity</h3>
                <Link href="/school-admin/audit" className="text-[10px] font-bold text-blue-600 hover:underline">View all</Link>
              </div>

              <div className="space-y-3 text-[10px] font-medium text-slate-700 leading-snug">
                <div className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1 shrink-0" />
                  <div>
                    <p>New fine raised for Kevin Wanjiru</p>
                    <span className="text-slate-400 font-mono text-[9px]">2h ago</span>
                  </div>
                </div>
                <div className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1 shrink-0" />
                  <div>
                    <p>25 new books added to library</p>
                    <span className="text-slate-400 font-mono text-[9px]">5h ago</span>
                  </div>
                </div>
                <div className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1 shrink-0" />
                  <div>
                    <p>Payment of KES 2,000 received</p>
                    <span className="text-slate-400 font-mono text-[9px]">1d ago</span>
                  </div>
                </div>
                <div className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-500 mt-1 shrink-0" />
                  <div>
                    <p>Book write-off approved</p>
                    <span className="text-slate-400 font-mono text-[9px]">1d ago</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* System Status (Span 2/12) */}
          <Card className="lg:col-span-2 border border-slate-200 shadow-xs p-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-xs font-bold text-slate-800">System Status</h3>
              </div>

              <div className="space-y-2 text-[10px] font-semibold text-slate-700">
                <div className="p-1.5 bg-emerald-50 text-emerald-700 rounded-lg flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>All systems operational</span>
                </div>

                <div className="space-y-1.5 border-t border-slate-100 pt-2">
                  {[
                    { label: "Database", state: "🟢" },
                    { label: "QR Services", state: "🟢" },
                    { label: "Payment Gateway", state: "🟢" },
                    { label: "Notifications", state: "🟢" },
                  ].map(({ label, state }) => (
                    <div key={label} className="flex justify-between items-center">
                      <span className="text-slate-500">{label}</span>
                      <span className="text-[8px] font-bold flex items-center gap-0.5">
                        <span>Operational</span>
                        <span>{state}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

        </div>


        {/* ─── ROW 4: KEY PERFORMANCE SPARKLINE CHARTS, BUDGET, REPORTS Center ─ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">

          {/* Key Performance Indicators (Span 6/12) */}
          <Card className="lg:col-span-6 border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-xs font-bold text-slate-800">Key Performance Indicators</h3>
              <Link href="/school-admin/analytics" className="text-[11px] font-bold text-blue-600 hover:underline">View analytics</Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {/* Spark 1 */}
              <div className="p-3 border border-slate-100 bg-slate-50/50 rounded-xl space-y-2">
                <div>
                  <p className="text-xs font-bold text-slate-900">4,356</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">Total Books</p>
                  <p className="text-[9px] font-bold text-emerald-600">↑ 7.3%</p>
                </div>
                {/* SVG sparkline */}
                <svg className="w-full h-8 stroke-emerald-500 fill-none stroke-2">
                  <path d="M0 25 Q10 20 20 28 T40 18 T60 12 T80 5 T100 8" />
                </svg>
              </div>

              {/* Spark 2 */}
              <div className="p-3 border border-slate-100 bg-slate-50/50 rounded-xl space-y-2">
                <div>
                  <p className="text-xs font-bold text-slate-900">1,248</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">Total Students</p>
                  <p className="text-[9px] font-bold text-blue-600">↑ 4.8%</p>
                </div>
                {/* SVG sparkline */}
                <svg className="w-full h-8 stroke-blue-500 fill-none stroke-2">
                  <path d="M0 25 Q15 28 30 18 T60 22 T90 10 T100 5" />
                </svg>
              </div>

              {/* Spark 3 */}
              <div className="p-3 border border-slate-100 bg-slate-50/50 rounded-xl space-y-2">
                <div>
                  <p className="text-xs font-bold text-slate-900">528</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">Books Issued</p>
                  <p className="text-[9px] font-bold text-amber-600">↑ 3.1%</p>
                </div>
                {/* SVG sparkline */}
                <svg className="w-full h-8 stroke-amber-500 fill-none stroke-2">
                  <path d="M0 20 Q10 24 25 15 T50 18 T75 10 T100 12" />
                </svg>
              </div>

              {/* Spark 4 */}
              <div className="p-3 border border-slate-100 bg-slate-50/50 rounded-xl space-y-2">
                <div>
                  <p className="text-xs font-bold text-slate-900 font-sans">47</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">Overdue Items</p>
                  <p className="text-[9px] font-bold text-rose-600">↑ 12.5%</p>
                </div>
                {/* SVG sparkline */}
                <svg className="w-full h-8 stroke-rose-500 fill-none stroke-2">
                  <path d="M0 25 Q20 28 40 18 T60 12 T80 2 T100 10" />
                </svg>
              </div>
            </div>
          </Card>

          {/* Budget vs Expenditure (Span 3/12) */}
          <Card className="lg:col-span-3 border border-slate-200 shadow-xs p-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h3 className="text-xs font-bold text-slate-800">Budget vs Expenditure (Library)</h3>
                <Link href="/school-admin/reports" className="text-[11px] font-bold text-blue-600 hover:underline">View report</Link>
              </div>

              <div className="space-y-3.5">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Budget</span>
                  <p className="text-lg font-black text-slate-900 font-mono">KES 250,000</p>
                </div>

                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="w-[60%] h-full bg-[#1D4ED8] rounded-full" />
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Spent (60%)</span>
                    <p className="font-bold text-slate-800 mt-0.5 font-mono">KES 150,000</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Balance</span>
                    <p className="font-bold text-emerald-600 mt-0.5 font-mono">KES 100,000</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Reports Center (Span 3/12) */}
          <Card className="lg:col-span-3 border border-slate-200 shadow-xs p-5 space-y-4">
            <h3 className="text-xs font-bold text-slate-800 border-b border-slate-100 pb-2.5">Reports Center</h3>

            <div className="grid grid-cols-2 gap-2.5">
              <Link href="/school-admin/reports/performance">
                <div className="p-2.5 rounded-xl border border-blue-200 bg-blue-50/50 hover:bg-blue-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                  <BarChart3 className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[9px] font-bold text-blue-900 leading-tight">Library Performance Report</span>
                </div>
              </Link>

              <Link href="/school-admin/reports/fines">
                <div className="p-2.5 rounded-xl border border-amber-200 bg-amber-50/50 hover:bg-amber-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                  <DollarSign className="w-4 h-4 text-amber-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[9px] font-bold text-amber-900 leading-tight">Fines & Payments Report</span>
                </div>
              </Link>

              <Link href="/school-admin/reports/inventory">
                <div className="p-2.5 rounded-xl border border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[9px] font-bold text-emerald-900 leading-tight">Inventory & Stock Report</span>
                </div>
              </Link>

              <Link href="/school-admin/reports/reading">
                <div className="p-2.5 rounded-xl border border-purple-200 bg-purple-50/50 hover:bg-purple-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                  <BookMarked className="w-4 h-4 text-purple-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[9px] font-bold text-purple-900 leading-tight">Student Reading Report</span>
                </div>
              </Link>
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

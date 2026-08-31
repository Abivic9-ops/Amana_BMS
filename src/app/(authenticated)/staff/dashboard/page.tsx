"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AuthenticatedLayout } from "@/components/layout/authenticated-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  AlertTriangle,
  DollarSign,
  Trophy,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  QrCode,
  Download,
  Maximize2,
  CheckCircle2,
  Clock,
  XCircle,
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
  UserCheck,
} from "lucide-react";
import { AmanaLogo } from "@/components/ui/amana-logo";

export default function StaffDashboardPage() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <AuthenticatedLayout>
      <div className="space-y-6">

        {/* ─── HEADER ROW & MOTTO QUOTE ─────────────────────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              Good afternoon, James! 👋
            </h1>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Here's your library overview for today.
            </p>
          </div>

          {/* Motto Quote */}
          <div className="bg-[#FFFDF5] border-l-4 border-[#1D4ED8] border border-blue-200/60 rounded-xl p-4 max-w-sm shadow-xs">
            <p className="text-xs font-semibold text-slate-800 italic leading-relaxed">
              "A teacher takes a hand, opens a mind, and touches a heart through a good book."
            </p>
            <p className="text-[11px] font-bold text-[#1D4ED8] mt-0.5">— Amana Motto</p>
          </div>
        </div>


        {/* ─── TOP 4 METRIC CARDS ───────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

          {/* Active Loans */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-5 space-y-3">
              <div className="p-2.5 w-fit rounded-xl bg-emerald-50 text-emerald-600">
                <BookOpen className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 tracking-tight">3</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Active Loans</div>
              </div>
              <Link href="/staff/loans" className="text-xs font-bold text-[#1D4ED8] hover:underline flex items-center gap-1">
                View all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

          {/* Overdue Item */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-5 space-y-3">
              <div className="p-2.5 w-fit rounded-xl bg-rose-50 text-rose-600">
                <AlertTriangle className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-3xl font-black text-rose-600 tracking-tight">1</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Overdue Item</div>
              </div>
              <Link href="/staff/overdue" className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1">
                See details <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

          {/* Outstanding Fines */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-5 space-y-3">
              <div className="p-2.5 w-fit rounded-xl bg-amber-50 text-amber-600">
                <CreditCard className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 tracking-tight">KES 200</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Outstanding Fines</div>
              </div>
              <Link href="/staff/fines" className="text-xs font-bold text-[#1D4ED8] hover:underline flex items-center gap-1">
                Pay now <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

          {/* Resources Borrowed */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-5 space-y-3">
              <div className="p-2.5 w-fit rounded-xl bg-purple-50 text-purple-600">
                <Trophy className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 tracking-tight">12</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Resources Borrowed</div>
              </div>
              <p className="text-xs font-bold text-purple-600">This term</p>
            </CardContent>
          </Card>

        </div>


        {/* ─── ROW 2: BANNER & QR CARD ──────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Library Stock-Take Week Banner (Span 8/12) */}
          <div className="lg:col-span-8 bg-[#071536] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden min-h-[220px] shadow-lg border border-slate-800">

            {/* Background Graphic */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-15 pointer-events-none hidden sm:flex items-center">
              <div className="flex items-end gap-2.5">
                <div className="w-12 h-20 bg-slate-500 rounded-sm" />
                <div className="w-10 h-24 bg-slate-600 rounded-sm" />
                <div className="w-14 h-16 bg-slate-700 rounded-sm" />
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

            {/* Slide Content */}
            <div className="relative z-10 space-y-4 max-w-lg px-6 my-auto">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F59E0B]">
                Library Stock-Take Week
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Help us keep accurate records. Kindly return all overdue items.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/staff/overdue">
                  <Button className="bg-[#F59E0B] hover:bg-amber-400 text-[#071536] font-bold text-xs px-5 h-9 rounded-xl shadow-md">
                    View Overdue Items
                  </Button>
                </Link>
                <Link href="/staff/catalogue">
                  <Button variant="outline" className="border-slate-500 text-white hover:bg-white/10 font-semibold text-xs px-5 h-9 rounded-xl">
                    View Catalogue
                  </Button>
                </Link>
              </div>
            </div>

            {/* Pagination Dots */}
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

          {/* My QR Access Card (Span 4/12) */}
          <Card className="lg:col-span-4 border border-slate-200 shadow-sm p-5 flex flex-col gap-4 bg-[#071536] text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <QrCode className="w-4 h-4 text-[#F59E0B]" />
                <span className="text-sm font-bold">My QR Access Card</span>
              </div>
              <button className="text-slate-400 hover:text-white transition p-1">
                <Info className="w-4 h-4" />
              </button>
            </div>

            {/* QR Code Visual */}
            <div className="bg-white rounded-xl p-4 flex items-center justify-center">
              <div className="relative w-32 h-32">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  {/* Corner squares */}
                  <rect x="5" y="5" width="25" height="25" rx="3" fill="#071536" />
                  <rect x="10" y="10" width="15" height="15" rx="2" fill="white" />
                  <rect x="13" y="13" width="9" height="9" rx="1" fill="#071536" />

                  <rect x="70" y="5" width="25" height="25" rx="3" fill="#071536" />
                  <rect x="75" y="10" width="15" height="15" rx="2" fill="white" />
                  <rect x="78" y="13" width="9" height="9" rx="1" fill="#071536" />

                  <rect x="5" y="70" width="25" height="25" rx="3" fill="#071536" />
                  <rect x="10" y="75" width="15" height="15" rx="2" fill="white" />
                  <rect x="13" y="78" width="9" height="9" rx="1" fill="#071536" />

                  {/* QR pattern simulation */}
                  {[35, 40, 45, 50, 55, 60, 65].map((x) =>
                    [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95].map((y) =>
                      Math.random() > 0.55 ? (
                        <rect key={`${x}-${y}`} x={x} y={y} width="4" height="4" rx="0.5" fill="#071536" opacity="0.7" />
                      ) : null
                    )
                  )}
                  {[5, 10, 15, 20, 25, 30].map((y) =>
                    [35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95].map((x) =>
                      Math.random() > 0.55 ? (
                        <rect key={`v${x}-${y}`} x={x} y={y} width="4" height="4" rx="0.5" fill="#071536" opacity="0.7" />
                      ) : null
                    )
                  )}
                  {[75, 80, 85, 90, 95].map((y) =>
                    [35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95].map((x) =>
                      Math.random() > 0.55 ? (
                        <rect key={`b${x}-${y}`} x={x} y={y} width="4" height="4" rx="0.5" fill="#071536" opacity="0.7" />
                      ) : null
                    )
                  )}

                  <rect x="40" y="40" width="20" height="20" rx="3" fill="white" />
                </svg>
                {/* Amana Logo Center */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="scale-[0.18]">
                    <AmanaLogo variant="dark" showTagline={false} />
                  </div>
                </div>
              </div>
            </div>

            {/* Staff Info */}
            <div>
              <p className="text-sm font-extrabold text-white">James Mwangi</p>
              <p className="text-xs font-bold text-[#F59E0B] font-mono">ID: STA-GHA-2024-0078</p>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] font-bold text-emerald-400">Active</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5 font-medium leading-tight">
                Scan this at the library for fast issue and return.
              </p>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <Button className="h-8 text-[11px] font-bold bg-[#F59E0B] hover:bg-amber-400 text-[#071536] rounded-xl gap-1.5">
                <Maximize2 className="w-3.5 h-3.5" />
                View Full Screen
              </Button>
              <Button variant="outline" className="h-8 text-[11px] font-bold border-slate-700 text-slate-200 hover:bg-white/10 rounded-xl gap-1.5">
                <Download className="w-3.5 h-3.5" />
                Download
              </Button>
            </div>
          </Card>

        </div>


        {/* ─── ROW 3: CURRENT LOANS, HOLDS, FINE CENTRE & QUICK ACTIONS ────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">

          {/* Left Column Stack (Span 8/12) */}
          <div className="lg:col-span-8 space-y-6">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              {/* My Current Loans */}
              <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-xs font-bold text-slate-800">My Current Loans</h3>
                  <Link href="/staff/loans" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
                </div>

                <div className="space-y-4">
                  {/* Book 1 */}
                  <div className="flex gap-2.5 items-start">
                    <div className="w-9 h-12 bg-gradient-to-b from-[#1E3A8A] to-[#071536] rounded-sm shadow shrink-0 flex items-center justify-center">
                      <BookOpen className="w-4 h-4 text-blue-200" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-800 truncate">Research Methods in Education</p>
                      <p className="text-[10px] text-slate-500 font-mono">Due: 03 Sep 2026</p>
                    </div>
                    <div className="text-right shrink-0">
                      <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border border-emerald-200 text-[9px] font-bold px-1.5 py-0.5">
                        On Time
                      </Badge>
                      <p className="text-[9px] font-bold text-emerald-600 mt-0.5">8 days left</p>
                    </div>
                  </div>

                  {/* Book 2 */}
                  <div className="flex gap-2.5 items-start">
                    <div className="w-9 h-12 bg-gradient-to-b from-slate-700 to-slate-900 rounded-sm shadow shrink-0 flex items-center justify-center">
                      <BookOpen className="w-4 h-4 text-slate-300" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-800 truncate">Discrete Mathematics</p>
                      <p className="text-[10px] text-slate-500 font-mono">Due: 28 Aug 2026</p>
                    </div>
                    <div className="text-right shrink-0">
                      <Badge className="bg-amber-50 text-amber-700 hover:bg-amber-50 border border-amber-200 text-[9px] font-bold px-1.5 py-0.5">
                        Due Soon
                      </Badge>
                      <p className="text-[9px] font-bold text-amber-600 mt-0.5">2 days left</p>
                    </div>
                  </div>

                  {/* Book 3 */}
                  <div className="flex gap-2.5 items-start">
                    <div className="w-9 h-12 bg-gradient-to-b from-rose-800 to-rose-950 rounded-sm shadow shrink-0 flex items-center justify-center">
                      <BookOpen className="w-4 h-4 text-rose-300" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-800 truncate">Educational Leadership</p>
                      <p className="text-[10px] text-rose-600 font-mono font-bold">Due: 20 Aug 2026</p>
                    </div>
                    <div className="text-right shrink-0">
                      <Badge className="bg-rose-50 text-rose-700 hover:bg-rose-50 border border-rose-200 text-[9px] font-bold px-1.5 py-0.5">
                        Overdue
                      </Badge>
                      <p className="text-[9px] font-bold text-rose-600 mt-0.5">5 days, fine accruing</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                  <button className="flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:underline">
                    <RefreshCw className="w-3.5 h-3.5" />
                    Renew Eligible
                  </button>
                  <Link href="/staff/loans" className="text-xs font-bold text-slate-700 hover:underline flex items-center gap-1">
                    Manage Loans <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </Card>

              {/* My Holds */}
              <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-xs font-bold text-slate-800">My Holds</h3>
                  <Link href="/staff/holds" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-2.5 items-start">
                    <div className="w-9 h-12 bg-gradient-to-b from-teal-800 to-teal-950 rounded-sm shadow shrink-0 flex items-center justify-center">
                      <BookOpen className="w-4 h-4 text-teal-300" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-xs font-bold text-slate-800">Teaching Secondary Mathematics</p>
                      <p className="text-[10px] text-slate-500">Odera, P.</p>
                      <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border border-emerald-200 text-[9px] font-bold px-1.5 py-0.5">
                        Ready for Pickup
                      </Badge>
                      <p className="text-[10px] text-slate-500 font-medium leading-tight">
                        Collect at Library Desk<br />
                        <span className="font-bold text-slate-700">by Fri, 5:00 PM</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-1">
                    <Button size="sm" className="flex-1 h-8 text-[11px] bg-[#1D4ED8] hover:bg-blue-700 text-white font-bold rounded-lg px-3">
                      Confirm Pickup
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 h-8 text-[11px] border-slate-300 text-slate-700 font-semibold rounded-lg px-3">
                      Cancel Hold
                    </Button>
                  </div>
                </div>
              </Card>

            </div>

            {/* Fine Centre */}
            <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h3 className="text-xs font-bold text-slate-800">Fine Centre</h3>
                <Link href="/staff/fines" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
              </div>

              <div className="space-y-3">
                {/* Fine 1 */}
                <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-rose-50 border border-rose-100 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 truncate">Discrete Mathematics</p>
                      <p className="text-[10px] text-slate-500 font-medium">Overdue Fine — KES 10/day × 5 days</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-bold text-rose-700 font-mono">KES 50</span>
                    <Button size="sm" className="h-7 text-[10px] font-bold bg-[#1D4ED8] hover:bg-blue-700 text-white rounded-lg px-3">
                      Pay Now
                    </Button>
                  </div>
                </div>

                {/* Fine 2 */}
                <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-amber-50 border border-amber-100 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 truncate">Damaged Atlas (Minor)</p>
                      <p className="text-[10px] text-slate-500 font-medium">Damage Fine</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-bold text-amber-700 font-mono">KES 150</span>
                    <div className="flex gap-1.5">
                      <Button size="sm" className="h-7 text-[10px] font-bold bg-[#1D4ED8] hover:bg-blue-700 text-white rounded-lg px-2.5">
                        Pay Now
                      </Button>
                      <Button size="sm" variant="outline" className="h-7 text-[10px] font-bold border-amber-300 text-amber-700 rounded-lg px-2.5">
                        Dispute
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Total & Pay All */}
              <div className="border-t border-slate-100 pt-3 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Total Outstanding</p>
                    <p className="text-lg font-black text-rose-600 font-mono">KES 200</p>
                  </div>
                </div>
                <Link href="/staff/fines" className="w-full sm:w-auto">
                  <Button className="w-full sm:w-auto h-9 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl gap-2 shadow-sm px-6">
                    <CreditCard className="w-4 h-4" />
                    Pay All via Paystack
                  </Button>
                </Link>
              </div>
            </Card>

          </div>

          {/* Right Column Stack (Span 4/12) */}
          <div className="lg:col-span-4 space-y-6">

            {/* Quick Actions (2x3 grid) */}
            <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
              <h3 className="text-xs font-bold text-slate-800 border-b border-slate-100 pb-2.5">Quick Actions</h3>

              <div className="grid grid-cols-2 gap-2.5">
                <Link href="/staff/catalogue">
                  <div className="p-3 rounded-xl border border-blue-200 bg-blue-50/50 hover:bg-blue-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                    <Search className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-blue-900">Search Catalogue</span>
                  </div>
                </Link>

                <Link href="/staff/resources">
                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                    <Layers className="w-5 h-5 text-slate-600 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-slate-900">Browse Subject Resources</span>
                  </div>
                </Link>

                <Link href="/staff/history">
                  <div className="p-3 rounded-xl border border-teal-200 bg-teal-50/50 hover:bg-teal-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                    <History className="w-5 h-5 text-teal-600 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-teal-900">My Loan History</span>
                  </div>
                </Link>

                <Link href="/staff/fines">
                  <div className="p-3 rounded-xl border border-rose-200 bg-rose-50/50 hover:bg-rose-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                    <DollarSign className="w-5 h-5 text-rose-600 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-rose-900">Pay a Fine</span>
                  </div>
                </Link>

                <Link href="/staff/loan-record">
                  <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 hover:bg-amber-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                    <Download className="w-5 h-5 text-amber-600 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-amber-900">Download My Loan Record (PDF)</span>
                  </div>
                </Link>

                <Link href="/staff/ask-librarian">
                  <div className="p-3 rounded-xl border border-purple-200 bg-purple-50/50 hover:bg-purple-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                    <MessageSquare className="w-5 h-5 text-purple-600 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-purple-900">Ask Librarian</span>
                  </div>
                </Link>
              </div>

              {/* Scan to Check In/Out */}
              <Link href="/staff/qr">
                <Button className="w-full h-10 bg-[#F59E0B] hover:bg-amber-400 text-[#071536] font-bold text-xs rounded-xl gap-2 shadow-sm mt-1">
                  <QrCode className="w-4 h-4" />
                  Scan to Check In/Out
                </Button>
              </Link>
            </Card>

            {/* Notifications & Announcements */}
            <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h3 className="text-xs font-bold text-slate-800">Notifications & Announcements</h3>
                <Link href="/staff/notifications" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
              </div>

              <div className="space-y-3 text-[11px] font-medium text-slate-700">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    <p className="leading-snug">New resource added: CBE Mathematics Grade 9</p>
                  </div>
                  <span className="text-[10px] text-slate-400 whitespace-nowrap">2h ago</span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                    <p className="leading-snug">Overdue notice: Discrete Mathematics</p>
                  </div>
                  <span className="text-[10px] text-slate-400 whitespace-nowrap">1d ago</span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-2">
                    <span className="w-2 h-2 rounded-full bg-slate-500 mt-1.5 shrink-0" />
                    <p className="leading-snug">Library closed for stock-take, Mon 1 Sep</p>
                  </div>
                  <span className="text-[10px] text-slate-400 whitespace-nowrap">3d ago</span>
                </div>
              </div>

              {/* Upcoming */}
              <div className="border-t border-slate-100 pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-800">Upcoming</h4>
                  <Link href="/staff/calendar" className="text-[11px] font-bold text-blue-600 hover:underline">View calendar</Link>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#1D4ED8] text-white flex flex-col items-center justify-center shrink-0">
                      <span className="text-[7px] font-bold text-blue-200 leading-none">SEP</span>
                      <span className="text-xs font-black leading-tight">01</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Library Stock-Take Day</p>
                      <p className="text-[10px] text-slate-500 font-medium">All day</p>
                    </div>
                  </div>
                  <button className="text-[10px] font-bold text-[#1D4ED8] hover:underline flex items-center gap-0.5">
                    <Bell className="w-3 h-3" />
                    <span>Remind Me</span>
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex flex-col items-center justify-center shrink-0">
                      <span className="text-[7px] font-bold text-amber-200 leading-none">SEP</span>
                      <span className="text-xs font-black leading-tight">05</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">New CBE Titles Arriving</p>
                      <p className="text-[10px] text-slate-500 font-medium">9:00 AM</p>
                    </div>
                  </div>
                  <button className="text-[10px] font-bold text-[#1D4ED8] hover:underline flex items-center gap-0.5">
                    <Bell className="w-3 h-3" />
                    <span>Remind Me</span>
                  </button>
                </div>
              </div>
            </Card>

          </div>

        </div>


        {/* ─── ROW 4: RECENTLY RETURNED & RECOMMENDED BOOKS (HORIZONTAL SLIDERS) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Recently Returned */}
          <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-xs font-bold text-slate-800">Recently Returned</h3>
              <Link href="/staff/loans" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-200">
              {[
                { title: "Principles of Economics", color: "from-emerald-700 to-emerald-950" },
                { title: "English Grammar in Use", color: "from-blue-700 to-blue-950" },
                { title: "Biology for Teachers", color: "from-teal-700 to-teal-950" },
                { title: "Kenya Secondary Atlas", color: "from-amber-700 to-amber-950" },
                { title: "Physics Practical Guide", color: "from-purple-705 to-purple-950" },
              ].map(({ title, color }) => (
                <div key={title} className="w-24 shrink-0 space-y-1.5 text-center">
                  <div className={`w-20 h-28 mx-auto bg-gradient-to-b ${color} rounded-md shadow flex flex-col items-center justify-between p-2 text-white relative`}>
                    <BookOpen className="w-5 h-5 opacity-40 mt-2" />
                    <span className="text-[8px] font-bold line-clamp-3 leading-snug">{title}</span>
                    <span className="w-5 h-5 rounded-full bg-emerald-500 border border-white text-white text-[10px] font-black flex items-center justify-center absolute -top-1.5 -right-1.5 shadow-sm">✓</span>
                  </div>
                  <p className="text-[9px] font-bold text-slate-700 truncate max-w-[80px] mx-auto">{title}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Recommended for your Class (Form 3) */}
          <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-xs font-bold text-slate-800">Recommended for your Class (Form 3)</h3>
              <Link href="/staff/recommended" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-200">
              {[
                { title: "CBE Advanced Mathematics", button: "Place a Hold", color: "from-indigo-700 to-indigo-950" },
                { title: "Chemistry Practical Book 3", badge: "Available", color: "from-orange-700 to-orange-950" },
                { title: "Kiswahili Kidato cha 3", button: "Place a Hold", color: "from-rose-700 to-rose-950" },
                { title: "Top Scholar Physics 3", badge: "Available", color: "from-sky-700 to-sky-950" },
                { title: "Essential Literature 3", badge: "Available", color: "from-violet-700 to-violet-950" },
              ].map(({ title, button, badge, color }) => (
                <div key={title} className="w-24 shrink-0 space-y-1.5 text-center">
                  <div className={`w-20 h-28 mx-auto bg-gradient-to-b ${color} rounded-md shadow flex flex-col items-center justify-between p-2 text-white relative`}>
                    <BookOpen className="w-5 h-5 opacity-40 mt-2" />
                    <span className="text-[8px] font-bold line-clamp-3 leading-snug">{title}</span>
                  </div>
                  <p className="text-[9px] font-bold text-slate-700 truncate max-w-[80px] mx-auto">{title}</p>
                  {badge && (
                    <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border border-emerald-200 text-[8px] font-black px-1.5 py-0">
                      {badge}
                    </Badge>
                  )}
                  {button && (
                    <button className="text-[8px] font-bold text-blue-600 hover:underline">
                      {button}
                    </button>
                  )}
                </div>
              ))}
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

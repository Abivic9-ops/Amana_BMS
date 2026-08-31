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
  BookCheck,
} from "lucide-react";
import { AmanaLogo } from "@/components/ui/amana-logo";

export default function ParentDashboardPage() {
  const [activeChild, setActiveChild] = useState<"kevin" | "lynne">("kevin");
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <AuthenticatedLayout>
      <div className="space-y-6">

        {/* ─── HEADER ROW & MOTTO QUOTE ─────────────────────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              Good afternoon, Grace! 👋
            </h1>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Here's your overview of your children's library activity.
            </p>
          </div>

          {/* Motto Quote */}
          <div className="bg-[#FFFDF5] border-l-4 border-[#1D4ED8] border border-blue-200/60 rounded-xl p-4 max-w-sm shadow-xs">
            <p className="text-xs font-semibold text-slate-800 italic leading-relaxed">
              "When we guide our children to read, we guide them to succeed."
            </p>
            <p className="text-[11px] font-bold text-[#1D4ED8] mt-0.5">— Amana Motto</p>
          </div>
        </div>


        {/* ─── TOP 4 METRIC CARDS ───────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

          {/* Children Linked */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-5 space-y-3">
              <div className="p-2.5 w-fit rounded-xl bg-green-50 text-green-600">
                <Users className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 tracking-tight">2</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Children</div>
              </div>
              <Link href="/parent/children" className="text-xs font-bold text-[#1D4ED8] hover:underline flex items-center gap-1">
                View all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

          {/* Active Loans */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-5 space-y-3">
              <div className="p-2.5 w-fit rounded-xl bg-blue-50 text-blue-600">
                <BookOpen className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 tracking-tight">5</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Active Loans</div>
              </div>
              <Link href="/parent/loans" className="text-xs font-bold text-[#1D4ED8] hover:underline flex items-center gap-1">
                View details <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

          {/* Total Outstanding Fines */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-5 space-y-3">
              <div className="p-2.5 w-fit rounded-xl bg-rose-50 text-rose-600">
                <AlertTriangle className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-3xl font-black text-rose-600 tracking-tight">KES 450</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Total Outstanding Fines</div>
              </div>
              <Link href="/parent/fines" className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1">
                Pay now <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

          {/* Reading Points */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-5 space-y-3">
              <div className="p-2.5 w-fit rounded-xl bg-purple-50 text-purple-600">
                <Trophy className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 tracking-tight">1,750</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Family Reading Points</div>
              </div>
              <p className="text-xs font-bold text-purple-600 flex items-center gap-1">
                Top 20% among parents <ArrowRight className="w-3.5 h-3.5" />
              </p>
            </CardContent>
          </Card>

        </div>


        {/* ─── ROW 2: ANNOUNCEMENT CAROUSEL & FAMILY FINES SUMMARY ─────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Carousel Banner (Span 8/12) */}
          <div className="lg:col-span-8 bg-[#071536] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden min-h-[220px] shadow-lg border border-slate-800">

            {/* Background Graphic */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-20 pointer-events-none hidden sm:flex items-center">
              <div className="scale-[0.8] origin-right flex items-center gap-4">
                {/* Simulated Shield Graphic */}
                <div className="w-24 h-28 border-4 border-[#F59E0B] rounded-b-full flex items-center justify-center relative bg-[#071536]">
                  <BookOpen className="w-12 h-12 text-[#F59E0B]" />
                  <div className="absolute -bottom-2 right-0 left-0 h-4 bg-emerald-500 rounded-full flex items-center justify-center border border-white text-[9px] font-black text-[#071536] uppercase font-sans">
                    ✓ Clear
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="w-16 h-3 bg-slate-500 rounded-sm" />
                  <div className="w-12 h-3 bg-slate-600 rounded-sm" />
                  <div className="w-20 h-3 bg-slate-700 rounded-sm" />
                </div>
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

            {/* Slide */}
            <div className="relative z-10 space-y-4 max-w-lg px-6 my-auto">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F59E0B]">
                Keep their record clean & their future bright
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Timely returns and payments build discipline and unlock their full potential.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/parent/overdue">
                  <Button className="bg-[#F59E0B] hover:bg-amber-400 text-[#071536] font-bold text-xs px-5 h-9 rounded-xl shadow-md">
                    View Overdue Items
                  </Button>
                </Link>
                <Link href="/parent/catalogue">
                  <Button variant="outline" className="border-slate-500 text-white hover:bg-white/10 font-semibold text-xs px-5 h-9 rounded-xl">
                    Visit Library Catalogue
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

          {/* Family Fines Summary (Span 4/12) */}
          <Card className="lg:col-span-4 border border-slate-200 shadow-sm p-5 flex flex-col justify-between bg-slate-900 text-white">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white">Family Fines Summary</span>
                <Link href="/parent/fines" className="text-xs font-bold text-blue-400 hover:underline">View all</Link>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between items-center text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Unpaid fines
                  </span>
                  <span className="font-bold text-white font-mono">KES 450</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Paid this term
                  </span>
                  <span className="font-bold text-white font-mono">KES 850</span>
                </div>
                <div className="flex justify-between items-center text-slate-300 border-b border-slate-800 pb-2.5">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Total paid (YTD)
                  </span>
                  <span className="font-bold text-white font-mono">KES 1,600</span>
                </div>
              </div>

              <div className="flex justify-between items-end pt-1">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Total Outstanding</p>
                  <p className="text-xl font-black text-rose-400 font-mono">KES 450</p>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4">
              <Link href="/parent/fines">
                <Button className="w-full h-10 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl gap-2 shadow-md">
                  <CreditCard className="w-4 h-4" />
                  Pay All via Paystack
                </Button>
              </Link>
              <div className="flex justify-center items-center gap-2 text-[10px] text-slate-400 font-medium">
                <span>Supports Visa, Mastercard, M-Pesa</span>
              </div>
            </div>
          </Card>

        </div>


        {/* ─── ROW 3: CHILD MANAGEMENT TABS & SUB-COLUMNS ──────────────────── */}
        <div className="space-y-4">

          {/* Child Tabs Selector */}
          <div className="flex items-center gap-2 border-b border-slate-200 pb-px">
            <button
              onClick={() => setActiveChild("kevin")}
              className={`px-4 py-2.5 text-xs font-bold transition-all relative ${
                activeChild === "kevin"
                  ? "text-[#1D4ED8] border-b-2 border-[#1D4ED8]"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              🧒 Kevin Wanjiru (Form 2A)
            </button>
            <button
              onClick={() => setActiveChild("lynne")}
              className={`px-4 py-2.5 text-xs font-bold transition-all relative ${
                activeChild === "lynne"
                  ? "text-[#1D4ED8] border-b-2 border-[#1D4ED8]"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              👧 Lynne Wanjiru (Form 1B)
            </button>
            <button className="ml-auto p-1.5 rounded-lg border border-dashed border-slate-300 hover:bg-slate-50 text-slate-600 transition flex items-center gap-1 text-[11px] font-bold">
              <Plus className="w-3.5 h-3.5" />
              Add / Link Child
            </button>
          </div>

          {/* Selected Child Info */}
          {activeChild === "kevin" ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {/* Column 1: Current Loans */}
              <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-xs font-bold text-slate-800">Kevin's Current Loans</h3>
                  <Link href="/parent/loans" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
                </div>

                <div className="space-y-4">
                  {/* Book 1 */}
                  <div className="flex gap-2.5 items-start">
                    <div className="w-9 h-12 bg-gradient-to-b from-[#1E3A8A] to-[#071536] rounded-sm shadow shrink-0 flex items-center justify-center">
                      <BookOpen className="w-4 h-4 text-blue-200" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-800 truncate">KLB Mathematics Form 2</p>
                      <p className="text-[10px] text-slate-500 font-mono">Due: 31 Aug 2026</p>
                    </div>
                    <div className="text-right shrink-0">
                      <Badge className="bg-amber-50 text-amber-700 hover:bg-amber-50 border border-amber-200 text-[9px] font-bold px-1.5 py-0.5">
                        Due Soon
                      </Badge>
                      <p className="text-[9px] font-bold text-amber-600 mt-0.5">2 days left</p>
                    </div>
                  </div>

                  {/* Book 2 */}
                  <div className="flex gap-2.5 items-start">
                    <div className="w-9 h-12 bg-gradient-to-b from-slate-700 to-slate-900 rounded-sm shadow shrink-0 flex items-center justify-center">
                      <BookOpen className="w-4 h-4 text-slate-300" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-800 truncate">Longhorn English Learner</p>
                      <p className="text-[10px] text-slate-500 font-mono">Due: 08 Sep 2026</p>
                    </div>
                    <div className="text-right shrink-0">
                      <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border border-emerald-200 text-[9px] font-bold px-1.5 py-0.5">
                        On Time
                      </Badge>
                      <p className="text-[9px] font-bold text-emerald-600 mt-0.5">10 days left</p>
                    </div>
                  </div>

                  {/* Book 3 */}
                  <div className="flex gap-2.5 items-start">
                    <div className="w-9 h-12 bg-gradient-to-b from-purple-800 to-purple-950 rounded-sm shadow shrink-0 flex items-center justify-center">
                      <BookOpen className="w-4 h-4 text-purple-300" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-800 truncate">Physical & Health Education</p>
                      <p className="text-[10px] text-slate-500 font-mono">Due: 15 Sep 2026</p>
                    </div>
                    <div className="text-right shrink-0">
                      <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border border-emerald-200 text-[9px] font-bold px-1.5 py-0.5">
                        On Time
                      </Badge>
                      <p className="text-[9px] font-bold text-emerald-600 mt-0.5">17 days left</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3 text-center">
                  <Link href="/parent/loans" className="text-xs font-bold text-[#1D4ED8] hover:underline flex items-center justify-center gap-1">
                    View All Loans <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </Card>

              {/* Column 2: Overdue Items */}
              <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-xs font-bold text-slate-800">Kevin's Overdue Items</h3>
                  <Link href="/parent/overdue" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-2.5 items-start">
                    <div className="w-9 h-12 bg-gradient-to-b from-rose-800 to-rose-950 rounded-sm shadow shrink-0 flex items-center justify-center">
                      <BookOpen className="w-4 h-4 text-rose-300" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-800">Complete Literature in English</p>
                      <p className="text-[10px] text-rose-600 font-bold font-mono">Due: 10 Aug 2026</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[10px] font-black text-rose-600">5 days overdue</span>
                    </div>
                  </div>

                  <div className="p-3 bg-rose-50/80 border border-rose-100 rounded-xl space-y-1.5 text-xs text-rose-900">
                    <p className="font-semibold flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 text-rose-500" /> Fine accruing: KES 10/day
                    </p>
                    <p className="font-bold text-rose-700">Current Fine: KES 50</p>
                  </div>

                  <div className="pt-2">
                    <Button className="w-full h-8 text-[11px] font-bold bg-[#1D4ED8] hover:bg-blue-700 text-white rounded-lg flex items-center justify-center gap-1.5 shadow-sm">
                      <Bell className="w-3.5 h-3.5" />
                      Remind Child
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Column 3: Holds */}
              <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-xs font-bold text-slate-800">Kevin's Holds</h3>
                  <Link href="/parent/holds" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-2.5 items-start">
                    <div className="w-9 h-12 bg-gradient-to-b from-teal-800 to-teal-950 rounded-sm shadow shrink-0 flex items-center justify-center">
                      <BookOpen className="w-4 h-4 text-teal-300" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-xs font-bold text-slate-800">Oxford Secondary Science Form 2</p>
                      <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border border-emerald-200 text-[9px] font-bold px-1.5 py-0.5">
                        Ready for Pickup
                      </Badge>
                      <p className="text-[10px] text-slate-500 font-medium leading-tight">
                        Collect at Library Desk<br />
                        <span className="font-bold text-slate-700">by Fri, 12:00 PM</span>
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
          ) : (
            // Empty / Mock layout for Lynne
            <div className="text-center py-12 border border-dashed border-slate-200 rounded-xl bg-white space-y-2">
              <Users className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-xs font-bold text-slate-800">Lynne Wanjiru's Account</p>
              <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
                No active loans or overdue alerts. Read history is clean and holds are up to date.
              </p>
              <Link href="/parent/loans" className="text-xs font-bold text-blue-600 hover:underline">View Book History</Link>
            </div>
          )}
        </div>


        {/* ─── ROW 4: RECENT ACTIVITY & PROGRESS & QUICK ACTIONS ────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">

          {/* Left Main (Span 9/12) */}
          <div className="lg:col-span-9 space-y-6">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              {/* Recent Activity */}
              <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-xs font-bold text-slate-800">Recent Activity for Kevin</h3>
                  <Link href="/parent/activity" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
                </div>

                <div className="space-y-4 text-xs font-medium text-slate-800">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Returned "KLB Science Form 2" in good condition</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">2 days ago</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Fine raised for overdue item "Complete Literature in English"</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">5 days ago</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <BookCheck className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">New book issued: "KLB Mathematics Form 2"</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">1 week ago</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Reading Progress */}
              <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-xs font-bold text-slate-800">Reading Progress (This Term)</h3>
                  <Link href="/parent/progress" className="text-[11px] font-bold text-blue-600 hover:underline">View details</Link>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Books Read</p>
                      <p className="text-2xl font-black text-slate-800">3 <span className="text-xs font-medium text-slate-400">of 6</span></p>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="w-1/2 h-full bg-emerald-500 rounded-full" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Reading Points</p>
                      <p className="text-2xl font-black text-slate-800">650</p>
                      <p className="text-[9px] font-bold text-emerald-600">Good job! 👏</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100 text-xs">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Top Category</span>
                      <p className="font-bold text-slate-800 mt-0.5">Sciences</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Points Rank</span>
                      <p className="font-bold text-slate-800 mt-0.5">Top 20%</p>
                    </div>
                  </div>
                </div>
              </Card>

            </div>

          </div>

          {/* Right Sidebar (Span 3/12) */}
          <div className="lg:col-span-3 space-y-6">

            {/* Quick Actions (2x3 grid) */}
            <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
              <h3 className="text-xs font-bold text-slate-800 border-b border-slate-100 pb-2.5">Quick Actions</h3>

              <div className="grid grid-cols-2 gap-2.5">
                <Link href="/parent/fines">
                  <div className="p-3 rounded-xl border border-blue-200 bg-blue-50/50 hover:bg-blue-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                    <DollarSign className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-blue-900">Pay Fines</span>
                  </div>
                </Link>

                <Link href="/parent/loans">
                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                    <BookOpen className="w-5 h-5 text-slate-600 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-slate-900">View All Loans</span>
                  </div>
                </Link>

                <Link href="/parent/reports">
                  <div className="p-3 rounded-xl border border-teal-200 bg-teal-50/50 hover:bg-teal-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                    <Download className="w-5 h-5 text-teal-600 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-teal-900">Download Reports</span>
                  </div>
                </Link>

                <Link href="/parent/messages">
                  <div className="p-3 rounded-xl border border-purple-200 bg-purple-50/50 hover:bg-purple-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center relative">
                    <MessageSquare className="w-5 h-5 text-purple-600 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-purple-900">Communication</span>
                  </div>
                </Link>

                <Link href="/parent/rules">
                  <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 hover:bg-amber-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                    <BookMarked className="w-5 h-5 text-amber-600 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-amber-900">Library Rules</span>
                  </div>
                </Link>

                <Link href="/parent/help">
                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                    <HelpCircle className="w-5 h-5 text-slate-600 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-slate-900">Support</span>
                  </div>
                </Link>
              </div>
            </Card>

            {/* Notifications */}
            <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h3 className="text-xs font-bold text-slate-800">Notifications</h3>
                <Link href="/parent/notifications" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
              </div>

              <div className="space-y-3 text-[11px] font-medium text-slate-700">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                    <p className="leading-snug">Fine reminder for Kevin: Complete Literature in English</p>
                  </div>
                  <span className="text-[10px] text-slate-400 whitespace-nowrap">5h ago</span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <p className="leading-snug">Oxford Secondary Science Form 2 is ready for pickup</p>
                  </div>
                  <span className="text-[10px] text-slate-400 whitespace-nowrap">1d ago</span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    <p className="leading-snug">New CBE textbooks available for Form 2 students</p>
                  </div>
                  <span className="text-[10px] text-slate-400 whitespace-nowrap">3d ago</span>
                </div>
              </div>

              {/* Upcoming */}
              <div className="border-t border-slate-100 pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-800">Upcoming</h4>
                  <Link href="/parent/calendar" className="text-[11px] font-bold text-blue-600 hover:underline">View calendar</Link>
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
                      <p className="text-xs font-bold text-slate-900">New CBE Textbooks Arrival</p>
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

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AuthenticatedLayout } from "@/components/layout/authenticated-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Layers,
  RefreshCw,
  AlertTriangle,
  DollarSign,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  QrCode,
  Barcode,
  BookmarkPlus,
  PlusCircle,
  Boxes,
  FileMinus,
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Calendar,
  ShieldCheck,
  Check
} from "lucide-react";

export default function BookstorianDashboardPage() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <AuthenticatedLayout>
      <div className="space-y-6">

        {/* ─── HEADER ROW & MOTTO BOX ──────────────────────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              Good afternoon, Peter! 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Here's what's happening in the library today.
            </p>
          </div>

          {/* Motto Quote Card (Matches media_1788173712671.jpg top right) */}
          <div className="bg-[#FFFDF5] border-l-4 border-[#F59E0B] border border-amber-200/60 rounded-xl p-3.5 max-w-md shadow-xs">
            <p className="text-xs font-semibold text-slate-800 italic leading-relaxed">
              "Protect the books, empower the learners, build the future."
            </p>
            <p className="text-[11px] font-bold text-[#F59E0B] mt-0.5">
              — Amana Custodian Motto
            </p>
          </div>
        </div>


        {/* ─── TOP 5 METRICS CARDS ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* Stat 1: Total Books */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex flex-col justify-between h-full space-y-2">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                  <BookOpen className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  ↑ 124 this term
                </span>
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900 tracking-tight">4,856</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Total Books</div>
              </div>
              <Link href="/bookstorian/books" className="text-[11px] font-bold text-emerald-600 hover:underline flex items-center justify-end gap-1 pt-1">
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

          {/* Stat 2: Available Copies */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex flex-col justify-between h-full space-y-2">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                  <Layers className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <span className="text-[11px] font-semibold text-slate-500">
                  75.0% availability
                </span>
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900 tracking-tight">3,642</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Available Copies</div>
              </div>
              <Link href="/bookstorian/copies" className="text-[11px] font-bold text-blue-600 hover:underline flex items-center justify-end gap-1 pt-1">
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

          {/* Stat 3: Books Issued Today */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex flex-col justify-between h-full space-y-2">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
                  <RefreshCw className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                  ↑ 18 vs yesterday
                </span>
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900 tracking-tight">152</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Books Issued Today</div>
              </div>
              <Link href="/bookstorian/issue" className="text-[11px] font-bold text-amber-600 hover:underline flex items-center justify-end gap-1 pt-1">
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

          {/* Stat 4: Overdue Items */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex flex-col justify-between h-full space-y-2">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
                  <AlertTriangle className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <span className="text-[11px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
                  ↑ 6 vs yesterday
                </span>
              </div>
              <div>
                <div className="text-2xl font-black text-rose-600 tracking-tight">27</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Overdue Items</div>
              </div>
              <Link href="/bookstorian/overdue" className="text-[11px] font-bold text-rose-600 hover:underline flex items-center justify-end gap-1 pt-1">
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

          {/* Stat 5: Total Outstanding Fines */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex flex-col justify-between h-full space-y-2">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
                  <DollarSign className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  ↓ 8.4% vs last week
                </span>
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900 tracking-tight">KES 9,450</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Total Outstanding Fines</div>
              </div>
              <Link href="/bookstorian/fines" className="text-[11px] font-bold text-purple-600 hover:underline flex items-center justify-end gap-1 pt-1">
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

        </div>


        {/* ─── ROW 2: CAROUSEL BANNER & QUICK ACTIONS ──────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Hero Announcement Carousel Banner (Span 7/12) */}
          <div className="lg:col-span-7 bg-[#071536] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-lg border border-slate-800 min-h-[220px]">
            
            {/* Background 3D Books Lamp graphic texture */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-44 h-44 opacity-20 pointer-events-none flex items-center justify-center">
              <BookOpen className="w-32 h-32 text-amber-400" />
            </div>

            {/* Left/Right Carousel Controls */}
            <button
              onClick={() => setActiveSlide((prev) => (prev === 0 ? 3 : prev - 1))}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-20"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveSlide((prev) => (prev === 3 ? 0 : prev + 1))}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-20"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Slide Content */}
            <div className="relative z-10 space-y-4 max-w-lg pl-6">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F59E0B]">
                Ensure Every Book. Every Record. Accounted For.
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Scan, issue, track and return with integrity. Amana makes accountability effortless.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="/bookstorian/issue">
                  <Button className="bg-[#F59E0B] hover:bg-[#ffb129] text-[#071536] font-bold text-xs px-5 h-9 rounded-xl shadow-md">
                    Issue a Book
                  </Button>
                </Link>
                <Link href="/bookstorian/return">
                  <Button variant="outline" className="border-slate-500 text-white hover:bg-white/10 font-semibold text-xs px-5 h-9 rounded-xl">
                    Return a Book
                  </Button>
                </Link>
              </div>
            </div>

            {/* Carousel Pagination Dots */}
            <div className="relative z-10 flex justify-center gap-1.5 pt-4">
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeSlide === i ? "bg-[#F59E0B] w-5" : "bg-slate-600"
                  }`}
                />
              ))}
            </div>

          </div>

          {/* Quick Actions Grid (Span 5/12) */}
          <Card className="lg:col-span-5 border border-slate-200 shadow-xs p-6 flex flex-col justify-between">
            <h3 className="text-sm font-bold text-slate-900 mb-4">Quick Actions</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3">
              
              <Link href="/bookstorian/qr-tools">
                <div className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 hover:border-emerald-300 transition-all text-center flex flex-col items-center gap-1.5 cursor-pointer group">
                  <QrCode className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-bold text-emerald-900">Scan Student QR</span>
                </div>
              </Link>

              <Link href="/bookstorian/barcode">
                <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 hover:bg-amber-50 hover:border-amber-300 transition-all text-center flex flex-col items-center gap-1.5 cursor-pointer group">
                  <Barcode className="w-5 h-5 text-amber-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-bold text-amber-900">Scan Book Barcode</span>
                </div>
              </Link>

              <Link href="/bookstorian/reservations">
                <div className="p-3 rounded-xl border border-purple-200 bg-purple-50/50 hover:bg-purple-50 hover:border-purple-300 transition-all text-center flex flex-col items-center gap-1.5 cursor-pointer group">
                  <BookmarkPlus className="w-5 h-5 text-purple-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-bold text-purple-900">New Reservation</span>
                </div>
              </Link>

              <Link href="/bookstorian/books/new">
                <div className="p-3 rounded-xl border border-blue-200 bg-blue-50/50 hover:bg-blue-50 hover:border-blue-300 transition-all text-center flex flex-col items-center gap-1.5 cursor-pointer group">
                  <PlusCircle className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-bold text-blue-900">Add New Book</span>
                </div>
              </Link>

              <Link href="/bookstorian/stock-take">
                <div className="p-3 rounded-xl border border-teal-200 bg-teal-50/50 hover:bg-teal-50 hover:border-teal-300 transition-all text-center flex flex-col items-center gap-1.5 cursor-pointer group">
                  <Boxes className="w-5 h-5 text-teal-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-bold text-teal-900">Stock Take</span>
                </div>
              </Link>

              <Link href="/bookstorian/fines">
                <div className="p-3 rounded-xl border border-rose-200 bg-rose-50/50 hover:bg-rose-50 hover:border-rose-300 transition-all text-center flex flex-col items-center gap-1.5 cursor-pointer group">
                  <FileMinus className="w-5 h-5 text-rose-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-bold text-rose-900">Fine an Item</span>
                </div>
              </Link>

            </div>
          </Card>

        </div>


        {/* ─── ROW 3: CIRCULATION SUMMARIES & RECENT ACTIVITY ─────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Today's Circulation */}
          <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs font-bold text-slate-900">Today's Circulation</h3>
              <Link href="/bookstorian/issue" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-600"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Issued</span>
                <span className="font-bold text-emerald-600 text-sm">152</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-600"><RefreshCw className="w-4 h-4 text-blue-500" /> Returned</span>
                <span className="font-bold text-blue-600 text-sm">98</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-600"><Clock className="w-4 h-4 text-amber-500" /> Renewed</span>
                <span className="font-bold text-amber-600 text-sm">26</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-600"><AlertTriangle className="w-4 h-4 text-rose-500" /> Overdue Returns</span>
                <span className="font-bold text-rose-600 text-sm">27</span>
              </div>
            </div>
          </Card>

          {/* Reservations & Holds */}
          <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs font-bold text-slate-900">Reservations & Holds</h3>
              <Link href="/bookstorian/reservations" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-600"><BookmarkPlus className="w-4 h-4 text-emerald-500" /> Ready for Pickup</span>
                <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 font-bold flex items-center justify-center text-xs">5</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-600"><Clock className="w-4 h-4 text-amber-500" /> Pending Approval</span>
                <span className="w-6 h-6 rounded-full bg-amber-50 text-amber-600 font-bold flex items-center justify-center text-xs">8</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-600"><Calendar className="w-4 h-4 text-blue-500" /> Upcoming (Next 24hrs)</span>
                <span className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-xs">3</span>
              </div>
            </div>
          </Card>

          {/* Overdue Summary */}
          <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs font-bold text-slate-900">Overdue Summary</h3>
              <Link href="/bookstorian/overdue" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-600"><AlertCircle className="w-4 h-4 text-amber-500" /> 1–3 days overdue</span>
                <span className="font-bold text-amber-600 text-sm">11</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-600"><AlertCircle className="w-4 h-4 text-orange-500" /> 4–7 days overdue</span>
                <span className="font-bold text-orange-600 text-sm">9</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-600"><AlertTriangle className="w-4 h-4 text-rose-600" /> More than 7 days</span>
                <span className="font-bold text-rose-600 text-sm">7</span>
              </div>
            </div>
          </Card>

          {/* Recent Activity Feed */}
          <Card className="border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs font-bold text-slate-900">Recent Activity</h3>
              <Link href="/bookstorian/activity" className="text-[11px] font-bold text-blue-600 hover:underline">View all</Link>
            </div>
            <div className="space-y-3 text-[11px]">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-slate-800">Issued "KLB Mathematics Form 3" to Kevin Wanjiru (Form 3B)</p>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 whitespace-nowrap">15m ago</span>
              </div>

              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500 mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-slate-800">Returned "Biology for High School" by Lynn Achieng (Form 2A)</p>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 whitespace-nowrap">35m ago</span>
              </div>

              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-500 mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-slate-800">New reservation for "Oxford Physics" by Brian Otieno (Form 4A)</p>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 whitespace-nowrap">1h ago</span>
              </div>

              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500 mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-slate-800">Fine paid: KES 200 by Mary Wairimu</p>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 whitespace-nowrap">2h ago</span>
              </div>

              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500 mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-slate-800">Damaged copy reported: "Atlas of Africa"</p>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 whitespace-nowrap">3h ago</span>
              </div>
            </div>
          </Card>

        </div>


        {/* ─── ROW 4: RECENTLY ISSUED BOOKS, STOCK OVERVIEW & LOW STOCK ───── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Recently Issued Books Table (Span 6/12) */}
          <Card className="lg:col-span-6 border border-slate-200 shadow-xs p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Recently Issued Books</h3>
              <Link href="/bookstorian/issue" className="text-xs font-bold text-blue-600 hover:underline">View all</Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px]">
                    <th className="py-2.5 px-2 font-bold">Book Title</th>
                    <th className="py-2.5 px-2 font-bold">Borrower</th>
                    <th className="py-2.5 px-2 font-bold">Class/Staff</th>
                    <th className="py-2.5 px-2 font-bold">Due Date</th>
                    <th className="py-2.5 px-2 font-bold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  <tr>
                    <td className="py-3 px-2 flex items-center gap-2 font-bold text-slate-900">
                      <div className="w-6 h-8 bg-emerald-900 text-emerald-200 text-[8px] font-mono rounded flex items-center justify-center shrink-0">KLB</div>
                      <span>KLB Mathematics Form 3</span>
                    </td>
                    <td className="py-3 px-2 text-slate-700">Kevin Wanjiru</td>
                    <td className="py-3 px-2 text-slate-500 font-mono">Form 3B</td>
                    <td className="py-3 px-2 text-slate-700">31 Aug 2026</td>
                    <td className="py-3 px-2 text-right">
                      <Badge variant="outline" className="border-amber-400/60 bg-amber-50 text-amber-700 text-[10px] font-bold">
                        Due Soon
                      </Badge>
                    </td>
                  </tr>

                  <tr>
                    <td className="py-3 px-2 flex items-center gap-2 font-bold text-slate-900">
                      <div className="w-6 h-8 bg-purple-900 text-purple-200 text-[8px] font-mono rounded flex items-center justify-center shrink-0">ADH</div>
                      <span>A Doll's House</span>
                    </td>
                    <td className="py-3 px-2 text-slate-700">Lynn Achieng</td>
                    <td className="py-3 px-2 text-slate-500 font-mono">Form 2A</td>
                    <td className="py-3 px-2 text-slate-700">05 Sep 2026</td>
                    <td className="py-3 px-2 text-right">
                      <Badge variant="outline" className="border-emerald-400/60 bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                        On Time
                      </Badge>
                    </td>
                  </tr>

                  <tr>
                    <td className="py-3 px-2 flex items-center gap-2 font-bold text-slate-900">
                      <div className="w-6 h-8 bg-blue-900 text-blue-200 text-[8px] font-mono rounded flex items-center justify-center shrink-0">BIO</div>
                      <span>Biology for High School</span>
                    </td>
                    <td className="py-3 px-2 text-slate-700">Brian Otieno</td>
                    <td className="py-3 px-2 text-slate-500 font-mono">Form 4A</td>
                    <td className="py-3 px-2 text-slate-700">03 Sep 2026</td>
                    <td className="py-3 px-2 text-right">
                      <Badge variant="outline" className="border-emerald-400/60 bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                        On Time
                      </Badge>
                    </td>
                  </tr>

                  <tr>
                    <td className="py-3 px-2 flex items-center gap-2 font-bold text-slate-900">
                      <div className="w-6 h-8 bg-rose-900 text-rose-200 text-[8px] font-mono rounded flex items-center justify-center shrink-0">CHEM</div>
                      <span>Chemistry Notes Form 4</span>
                    </td>
                    <td className="py-3 px-2 text-slate-700">Mercy Anyango</td>
                    <td className="py-3 px-2 text-slate-500 font-mono">Form 4B</td>
                    <td className="py-3 px-2 text-slate-700">28 Aug 2026</td>
                    <td className="py-3 px-2 text-right">
                      <Badge variant="outline" className="border-rose-400/60 bg-rose-50 text-rose-700 text-[10px] font-bold">
                        Overdue
                      </Badge>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>

          {/* Library Stock Overview Donut Chart (Span 3/12) */}
          <Card className="lg:col-span-3 border border-slate-200 shadow-xs p-6 space-y-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Library Stock Overview</h3>
              <Link href="/bookstorian/reports" className="text-xs font-bold text-blue-600 hover:underline">View report</Link>
            </div>

            {/* SVG Donut Chart Visual */}
            <div className="relative w-40 h-40 mx-auto flex items-center justify-center my-2">
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                {/* Available (Emerald 65%) */}
                <circle cx="50" cy="50" r="38" stroke="#10B981" strokeWidth="14" fill="none" strokeDasharray="155 238" strokeDashoffset="0" />
                {/* Issued (Blue 21.7%) */}
                <circle cx="50" cy="50" r="38" stroke="#3B82F6" strokeWidth="14" fill="none" strokeDasharray="52 238" strokeDashoffset="-155" />
                {/* Reserved (Amber 2.0%) */}
                <circle cx="50" cy="50" r="38" stroke="#F59E0B" strokeWidth="14" fill="none" strokeDasharray="10 238" strokeDashoffset="-207" />
                {/* Lost/Damaged (Rose 1.3%) */}
                <circle cx="50" cy="50" r="38" stroke="#EF4444" strokeWidth="14" fill="none" strokeDasharray="6 238" strokeDashoffset="-217" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-lg font-black text-slate-900 leading-tight">4,856</span>
                <span className="text-[10px] font-semibold text-slate-500">Total Books</span>
              </div>
            </div>

            {/* Legend */}
            <div className="space-y-2 text-[11px] font-medium pt-1">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Available</span>
                <span className="font-bold text-slate-800">3,642 (75.0%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Issued</span>
                <span className="font-bold text-slate-800">1,052 (21.7%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Reserved / On Hold</span>
                <span className="font-bold text-slate-800">98 (2.0%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Lost / Damaged</span>
                <span className="font-bold text-slate-800">64 (1.3%)</span>
              </div>
            </div>
          </Card>

          {/* Low Stock Alerts (Span 3/12) */}
          <Card className="lg:col-span-3 border border-slate-200 shadow-xs p-6 space-y-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Low Stock Alerts</h3>
              <Link href="/bookstorian/books" className="text-xs font-bold text-blue-600 hover:underline">View all</Link>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="text-xs font-bold text-slate-800 truncate">Oxford Secondary Science Form 2</span>
                </div>
                <Badge variant="outline" className="border-amber-400 text-amber-800 bg-amber-100 text-[10px] font-bold shrink-0">
                  3 copies left
                </Badge>
              </div>

              <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="text-xs font-bold text-slate-800 truncate">KLB English Notes Form 1</span>
                </div>
                <Badge variant="outline" className="border-amber-400 text-amber-800 bg-amber-100 text-[10px] font-bold shrink-0">
                  2 copies left
                </Badge>
              </div>

              <div className="p-3 rounded-xl border border-rose-200 bg-rose-50/50 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span className="text-xs font-bold text-slate-800 truncate">Longhorn Kiswahili Student Book</span>
                </div>
                <Badge variant="outline" className="border-rose-400 text-rose-800 bg-rose-100 text-[10px] font-bold shrink-0">
                  1 copy left
                </Badge>
              </div>

              <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="text-xs font-bold text-slate-800 truncate">Business Studies Today Form 3</span>
                </div>
                <Badge variant="outline" className="border-amber-400 text-amber-800 bg-amber-100 text-[10px] font-bold shrink-0">
                  2 copies left
                </Badge>
              </div>
            </div>
          </Card>

        </div>


        {/* ─── ROW 5: UPCOMING RETURNS, FINE VERIFICATION & SYSTEM STATUS ──── */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-6">

          {/* Upcoming Returns (Next 7 Days) Calendar Strip (Span 5/12) */}
          <Card className="lg:col-span-5 border border-slate-200 shadow-xs p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Upcoming Returns (Next 7 Days)</h3>
              <Link href="/bookstorian/calendar" className="text-xs font-bold text-blue-600 hover:underline">View calendar</Link>
            </div>

            {/* 7-Day Horizontal Strip */}
            <div className="grid grid-cols-7 gap-1.5 pt-2">
              {[
                { day: "Today", count: 22, active: true },
                { day: "Tomorrow", count: 18, active: false },
                { day: "23 May", count: 15, active: false },
                { day: "24 May", count: 12, active: false },
                { day: "25 May", count: 9, active: false },
                { day: "26 May", count: 11, active: false },
                { day: "27 May", count: 8, active: false },
              ].map(({ day, count, active }) => (
                <div
                  key={day}
                  className={`p-2.5 rounded-xl border text-center flex flex-col justify-between h-20 transition-all ${
                    active
                      ? "bg-[#071536] text-white border-[#071536] shadow-sm"
                      : "bg-slate-50 text-slate-800 border-slate-200"
                  }`}
                >
                  <Calendar className={`w-3.5 h-3.5 mx-auto ${active ? "text-[#F59E0B]" : "text-slate-400"}`} />
                  <span className={`text-[9px] font-bold truncate ${active ? "text-slate-300" : "text-slate-500"}`}>{day}</span>
                  <span className={`text-base font-extrabold ${active ? "text-[#F59E0B]" : "text-slate-900"}`}>{count}</span>
                  <span className={`text-[8px] font-medium ${active ? "text-slate-400" : "text-slate-400"}`}>returns</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Fine Verification Summary (Span 4/12) */}
          <Card className="lg:col-span-4 border border-slate-200 shadow-xs p-6 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Fine Verification</h3>
              <Link href="/bookstorian/payments" className="text-xs font-bold text-blue-600 hover:underline">View all</Link>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-center">
                <span className="text-lg font-black text-amber-700">12</span>
                <p className="text-[10px] font-bold text-amber-900 mt-0.5 leading-tight">Pending Review</p>
              </div>
              <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 text-center">
                <span className="text-lg font-black text-purple-700">5</span>
                <p className="text-[10px] font-bold text-purple-900 mt-0.5 leading-tight">Disputed</p>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-center">
                <span className="text-lg font-black text-rose-700">18</span>
                <p className="text-[10px] font-bold text-rose-900 mt-0.5 leading-tight">Awaiting Payment</p>
              </div>
            </div>

            <Link href="/bookstorian/payments">
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs h-10 rounded-xl gap-2 shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verify Payments</span>
              </Button>
            </Link>
          </Card>

          {/* System Status Monitor (Span 3/12) */}
          <Card className="lg:col-span-3 border border-slate-200 shadow-xs p-6 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">System Status</h3>
              <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">Operational</span>
            </div>

            <div className="space-y-2 text-xs font-medium text-slate-700">
              <div className="flex items-center justify-between">
                <span>Database</span>
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  Operational <Check className="w-3 h-3" />
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>QR Services</span>
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  Operational <Check className="w-3 h-3" />
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Payment Gateway</span>
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  Operational <Check className="w-3 h-3" />
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Real-time Sync</span>
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  Operational <Check className="w-3 h-3" />
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-[10px] text-slate-500 font-medium">Last Sync: <strong>2 mins ago</strong></span>
              <Button variant="outline" size="sm" className="h-7 text-[10px] font-bold rounded-lg px-2.5">
                Refresh Status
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

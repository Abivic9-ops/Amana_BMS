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
} from "lucide-react";
import { AmanaLogo } from "@/components/ui/amana-logo";

export default function StudentDashboardPage() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <AuthenticatedLayout>
      <div className="space-y-6">

        {/* ─── HEADER ROW & MOTTO QUOTE ─────────────────────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              Good afternoon, Brian! 👋
            </h1>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Welcome back to{" "}
              <Link href="/student/catalogue" className="text-[#1D4ED8] font-bold hover:underline">
                Green Hills Academy Library
              </Link>
            </p>
          </div>

          {/* Motto Quote */}
          <div className="bg-[#FFFDF5] border-l-4 border-[#F59E0B] border border-amber-200/60 rounded-xl p-4 max-w-sm shadow-xs">
            <p className="text-xs font-semibold text-slate-800 italic leading-relaxed">
              "A borrowed book, honestly returned, builds a trustworthy nation."
            </p>
            <p className="text-[11px] font-bold text-[#F59E0B] mt-0.5">— Amana Motto</p>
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
                <div className="text-3xl font-black text-slate-900 tracking-tight">2</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Active Loans</div>
              </div>
              <Link href="/student/books" className="text-xs font-bold text-[#1D4ED8] hover:underline flex items-center gap-1">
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
              <Link href="/student/overdue" className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1">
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
                <div className="text-3xl font-black text-slate-900 tracking-tight">KES 350</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Outstanding Fines</div>
              </div>
              <Link href="/student/fines" className="text-xs font-bold text-amber-600 hover:underline flex items-center gap-1">
                Pay now <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

          {/* Reading Points / Term Rank */}
          <Card className="border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
            <CardContent className="p-5 space-y-3">
              <div className="p-2.5 w-fit rounded-xl bg-purple-50 text-purple-600">
                <Trophy className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 tracking-tight">1,180</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">Reading Points / Term Rank</div>
              </div>
              <p className="text-xs font-bold text-purple-600">Top 15% this term</p>
            </CardContent>
          </Card>

        </div>


        {/* ─── ROW 2: ANNOUNCEMENT CAROUSEL & QR CARD ──────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Announcement Banner (Span 8/12) */}
          <div className="lg:col-span-8 bg-[#071536] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden min-h-[200px] shadow-lg border border-slate-800">

            {/* Background Book Graphic */}
            <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-15 pointer-events-none hidden sm:flex items-center">
              <BookOpen className="w-36 h-36 text-amber-400" />
            </div>

            {/* Carousel Controls */}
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
            <div className="relative z-10 space-y-4 max-w-lg px-6">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F59E0B]">
                Term 2 Book Return Week
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Return all overdue books by Friday to clear your record before exams begin.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/student/overdue">
                  <Button className="bg-[#F59E0B] hover:bg-[#ffb129] text-[#071536] font-bold text-xs px-5 h-9 rounded-xl shadow-md">
                    View My Overdue Books
                  </Button>
                </Link>
                <Link href="/student/catalogue">
                  <Button variant="outline" className="border-slate-500 text-white hover:bg-white/10 font-semibold text-xs px-5 h-9 rounded-xl">
                    View Library Catalogue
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
                {/* QR Code grid simulation */}
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  {/* QR corner squares */}
                  <rect x="5" y="5" width="25" height="25" rx="3" fill="#071536" />
                  <rect x="10" y="10" width="15" height="15" rx="2" fill="white" />
                  <rect x="13" y="13" width="9" height="9" rx="1" fill="#071536" />

                  <rect x="70" y="5" width="25" height="25" rx="3" fill="#071536" />
                  <rect x="75" y="10" width="15" height="15" rx="2" fill="white" />
                  <rect x="78" y="13" width="9" height="9" rx="1" fill="#071536" />

                  <rect x="5" y="70" width="25" height="25" rx="3" fill="#071536" />
                  <rect x="10" y="75" width="15" height="15" rx="2" fill="white" />
                  <rect x="13" y="78" width="9" height="9" rx="1" fill="#071536" />

                  {/* QR data dots pattern */}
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

                  {/* Center logo area */}
                  <rect x="40" y="40" width="20" height="20" rx="3" fill="white" />
                </svg>
                {/* Amana logo center */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="scale-[0.18]">
                    <AmanaLogo variant="dark" showTagline={false} />
                  </div>
                </div>
              </div>
            </div>

            {/* Student Info */}
            <div>
              <p className="text-sm font-extrabold text-white">Brian Kiptoo</p>
              <p className="text-xs font-bold text-[#F59E0B] font-mono">STU-GHA-2024-0116</p>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] font-bold text-emerald-400">Active</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5 font-medium leading-tight">
                Scan this at the book room for instant checkout — no password needed.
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


        {/* ─── ROW 3: CURRENTLY ISSUED BOOKS, MY HOLDS, QUICK ACTIONS ──────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">

          {/* Currently Issued Books (Span 5/12) */}
          <Card className="lg:col-span-5 border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">Currently Issued Books</h3>
              <Link href="/student/books" className="text-xs font-bold text-blue-600 hover:underline">View all</Link>
            </div>

            <div className="space-y-4">
              {/* Book 1: On Time */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-14 bg-gradient-to-b from-emerald-700 to-emerald-900 rounded-sm shadow-md shrink-0 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-emerald-200" strokeWidth={1.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">Things Fall Apart</p>
                  <p className="text-[11px] text-slate-500 font-medium">Chinua Achebe</p>
                  <p className="text-[11px] text-slate-500 font-mono mt-0.5">Due: 02 Sep 2026</p>
                </div>
                <div className="text-right shrink-0">
                  <Badge variant="outline" className="text-emerald-700 border-emerald-300 bg-emerald-50 text-[10px] font-bold">On Time</Badge>
                  <p className="text-[11px] font-bold text-emerald-600 mt-1">7 days left</p>
                </div>
              </div>

              {/* Book 2: Due Soon */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-14 bg-gradient-to-b from-blue-700 to-blue-900 rounded-sm shadow-md shrink-0 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-blue-200" strokeWidth={1.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">KLB Mathematics Form 3</p>
                  <p className="text-[11px] text-slate-500 font-medium">Kenya Literature Bureau</p>
                  <p className="text-[11px] text-slate-500 font-mono mt-0.5">Due: 28 Aug 2026</p>
                </div>
                <div className="text-right shrink-0">
                  <Badge variant="outline" className="text-amber-700 border-amber-300 bg-amber-50 text-[10px] font-bold">Due Soon</Badge>
                  <p className="text-[11px] font-bold text-amber-600 mt-1">2 days left</p>
                </div>
              </div>

              {/* Book 3: Overdue */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-14 bg-gradient-to-b from-rose-700 to-rose-900 rounded-sm shadow-md shrink-0 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-rose-200" strokeWidth={1.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">Advanced Chemistry Notes</p>
                  <p className="text-[11px] text-slate-500 font-medium">KLB</p>
                  <p className="text-[11px] text-rose-600 font-mono font-bold mt-0.5">Due: 20 Aug 2026</p>
                </div>
                <div className="text-right shrink-0">
                  <Badge variant="outline" className="text-rose-700 border-rose-300 bg-rose-50 text-[10px] font-bold">Overdue</Badge>
                  <p className="text-[11px] font-bold text-rose-600 mt-1">6 days, fine accruing</p>
                  <p className="text-[11px] font-bold text-rose-700">KES 60</p>
                </div>
              </div>
            </div>

            {/* Book Actions */}
            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
              <button className="flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:underline">
                <RefreshCw className="w-3.5 h-3.5" />
                Renew Eligible
              </button>
              <Link href="/student/books" className="text-xs font-bold text-slate-700 hover:underline flex items-center gap-1">
                Manage Loans <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Card>

          {/* My Holds (Span 4/12) */}
          <Card className="lg:col-span-4 border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">My Holds</h3>
              <Link href="/student/holds" className="text-xs font-bold text-blue-600 hover:underline">View all</Link>
            </div>

            <div className="space-y-4">
              {/* Hold 1 */}
              <div className="flex items-start gap-3">
                <div className="w-16 h-20 bg-gradient-to-b from-teal-800 to-teal-950 rounded-md shadow-md shrink-0 flex items-center justify-center">
                  <BookOpen className="w-7 h-7 text-teal-200" strokeWidth={1} />
                </div>
                <div className="flex-1 space-y-2">
                  <div>
                    <p className="text-xs font-bold text-slate-900">River and the Source</p>
                    <p className="text-[11px] text-slate-500 font-medium">Margaret Ogola</p>
                  </div>
                  <Badge variant="outline" className="text-emerald-700 border-emerald-300 bg-emerald-50 text-[10px] font-bold">
                    Ready for Pickup
                  </Badge>
                  <p className="text-[11px] text-slate-500 font-medium">
                    Collect at Library Desk<br />
                    <span className="font-bold text-slate-700">by Fri, 5:00 PM</span>
                  </p>
                  <div className="flex gap-2 pt-1">
                    <Button size="sm" className="h-7 text-[11px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold rounded-lg px-3">
                      Confirm Pickup
                    </Button>
                    <Button size="sm" variant="outline" className="h-7 text-[11px] border-slate-300 text-slate-700 font-semibold rounded-lg px-3">
                      Cancel Hold
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Quick Actions (Span 3/12) */}
          <Card className="lg:col-span-3 border border-slate-200 shadow-xs p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">Quick Actions</h3>

            <div className="grid grid-cols-2 gap-2.5">
              <Link href="/student/catalogue">
                <div className="p-3 rounded-xl border border-blue-200 bg-blue-50/50 hover:bg-blue-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                  <Search className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold text-blue-900">Browse Catalogue</span>
                </div>
              </Link>

              <Link href="/student/history">
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                  <History className="w-5 h-5 text-slate-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold text-slate-900">My Book History</span>
                </div>
              </Link>

              <Link href="/student/notifications">
                <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 hover:bg-amber-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center relative">
                  <Bell className="w-5 h-5 text-amber-600 group-hover:scale-110 transition-transform" />
                  <span className="absolute top-2 right-2 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">3</span>
                  <span className="text-[10px] font-bold text-amber-900">Notifications</span>
                </div>
              </Link>

              <Link href="/student/fines">
                <div className="p-3 rounded-xl border border-rose-200 bg-rose-50/50 hover:bg-rose-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                  <DollarSign className="w-5 h-5 text-rose-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold text-rose-900">Pay a Fine</span>
                </div>
              </Link>

              <Link href="/student/book-record">
                <div className="p-3 rounded-xl border border-teal-200 bg-teal-50/50 hover:bg-teal-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                  <Download className="w-5 h-5 text-teal-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold text-teal-900">Download My Book Record (PDF)</span>
                </div>
              </Link>

              <Link href="/student/ask-bookstorian">
                <div className="p-3 rounded-xl border border-purple-200 bg-purple-50/50 hover:bg-purple-50 transition-all flex flex-col items-center gap-1.5 group cursor-pointer text-center">
                  <MessageSquare className="w-5 h-5 text-purple-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold text-purple-900">Ask Bookstorian</span>
                </div>
              </Link>
            </div>

            {/* QR Scan to Check In/Out */}
            <Link href="/student/qr">
              <Button className="w-full h-10 bg-[#F59E0B] hover:bg-amber-400 text-[#071536] font-bold text-xs rounded-xl gap-2 shadow-sm mt-1">
                <QrCode className="w-4 h-4" />
                Scan to Check In/Out
              </Button>
            </Link>
          </Card>

        </div>


        {/* ─── ROW 4: FINE CENTRE, NOTIFICATIONS & UPCOMING ─────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">

          {/* Fine Centre (Span 5/12) */}
          <Card className="lg:col-span-5 border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">Fine Centre</h3>
              <Link href="/student/fines" className="text-xs font-bold text-blue-600 hover:underline">View all</Link>
            </div>

            <div className="space-y-3">
              {/* Fine 1 */}
              <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-rose-50 border border-rose-200">
                <div className="flex items-center gap-2 min-w-0">
                  <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">Advanced Chemistry Notes</p>
                    <p className="text-[11px] text-slate-500 font-medium">Overdue Fine</p>
                    <p className="text-[11px] font-bold text-rose-700 font-mono">KES 10/day × 6 days = KES 60</p>
                  </div>
                </div>
                <Button size="sm" className="h-7 text-[10px] font-bold bg-[#1D4ED8] hover:bg-[#1E40AF] text-white rounded-lg px-3 shrink-0">
                  Pay Now
                </Button>
              </div>

              {/* Fine 2 */}
              <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200">
                <div className="flex items-center gap-2 min-w-0">
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">Atlas of Africa</p>
                    <p className="text-[11px] text-slate-500 font-medium">Damage Fine (Minor)</p>
                    <p className="text-[11px] font-bold text-amber-700 font-mono">KES 200</p>
                  </div>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <Button size="sm" className="h-7 text-[10px] font-bold bg-[#1D4ED8] hover:bg-[#1E40AF] text-white rounded-lg px-2.5">
                    Pay Now
                  </Button>
                  <Button size="sm" variant="outline" className="h-7 text-[10px] font-bold border-amber-300 text-amber-700 rounded-lg px-2.5">
                    Dispute
                  </Button>
                </div>
              </div>
            </div>

            {/* Total & Pay All */}
            <div className="border-t border-slate-100 pt-3 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600">Total Outstanding</span>
                <span className="text-lg font-black text-rose-600">KES 350</span>
              </div>
              <Link href="/student/fines">
                <Button className="w-full h-10 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl gap-2 shadow-sm">
                  <CreditCard className="w-4 h-4" />
                  Pay All via Paystack
                </Button>
              </Link>
            </div>
          </Card>

          {/* Notifications & Announcements (Span 4/12) */}
          <Card className="lg:col-span-4 border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">Notifications & Announcements</h3>
              <Link href="/student/notifications" className="text-xs font-bold text-blue-600 hover:underline">View all</Link>
            </div>

            <div className="space-y-3 text-[11px]">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                  <p className="font-semibold text-slate-800 leading-snug">New fine raised for Advanced Chemistry Notes</p>
                </div>
                <span className="text-[10px] text-slate-400 whitespace-nowrap shrink-0">2h ago</span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                  <p className="font-semibold text-slate-800 leading-snug">"River and the Source" is ready for pickup</p>
                </div>
                <span className="text-[10px] text-slate-400 whitespace-nowrap shrink-0">1d ago</span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                  <p className="font-semibold text-slate-800 leading-snug">Library closed for stock-take, Mon 1 Sep</p>
                </div>
                <span className="text-[10px] text-slate-400 whitespace-nowrap shrink-0">3d ago</span>
              </div>
            </div>

            {/* Upcoming Section */}
            <div className="border-t border-slate-100 pt-4 space-y-3">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold text-slate-900">Upcoming</h4>
                <Link href="/student/calendar" className="text-[11px] font-bold text-blue-600 hover:underline">View calendar</Link>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#1D4ED8] text-white flex flex-col items-center justify-center shrink-0">
                    <span className="text-[8px] font-bold text-blue-200 leading-none">SEP</span>
                    <span className="text-base font-black leading-tight">01</span>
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
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex flex-col items-center justify-center shrink-0">
                    <span className="text-[8px] font-bold text-amber-200 leading-none">SEP</span>
                    <span className="text-base font-black leading-tight">05</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">New CBE Grade 9 Titles Arriving</p>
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

          {/* Upcoming Returns (Span 3/12) — placeholder progress panel */}
          <Card className="lg:col-span-3 border border-slate-200 shadow-xs p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">Book Return Status</h3>

            <div className="space-y-3">
              {[
                { title: "Things Fall Apart", days: 7, total: 14, color: "emerald", status: "On Time" },
                { title: "KLB Mathematics Form 3", days: 2, total: 14, color: "amber", status: "Due Soon" },
                { title: "Advanced Chemistry Notes", days: -6, total: 14, color: "rose", status: "Overdue" },
              ].map(({ title, days, total, color, status }) => {
                const pct = Math.max(0, Math.min(100, ((total + days) / total) * 100));
                const colorMap: Record<string, string> = {
                  emerald: "bg-emerald-500",
                  amber: "bg-amber-500",
                  rose: "bg-rose-500",
                };
                const textColorMap: Record<string, string> = {
                  emerald: "text-emerald-600",
                  amber: "text-amber-600",
                  rose: "text-rose-600",
                };
                return (
                  <div key={title} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-bold text-slate-800 truncate max-w-[130px]">{title}</p>
                      <span className={`text-[10px] font-bold ${textColorMap[color]}`}>{status}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${colorMap[color]}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className={`text-[10px] font-semibold ${textColorMap[color]}`}>
                      {days > 0 ? `${days} days remaining` : `${Math.abs(days)} days overdue`}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2">
              <p className="text-[11px] font-bold text-slate-600">Term Reading Progress</p>
              <div className="flex items-end gap-1 h-10">
                {[40, 65, 55, 80, 60, 90, 75].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm bg-[#1D4ED8]"
                    style={{ height: `${h}%`, opacity: 0.6 + i * 0.06 }}
                  />
                ))}
              </div>
              <p className="text-[10px] text-slate-400 font-medium text-right">Books read this term</p>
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

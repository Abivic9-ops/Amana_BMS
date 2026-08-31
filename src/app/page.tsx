"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AmanaLogo } from "@/components/ui/amana-logo";
import { useRoleContext } from "@/context/role-context";
import { USER_ROLES, UserRole } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  BookOpen,
  RefreshCw,
  DollarSign,
  BarChart3,
  ShieldCheck,
  Bell,
  Users,
  GraduationCap,
  Building2,
  UserCheck,
  Settings,
  Calendar,
  Lock,
  ThumbsUp,
  Award,
  ChevronDown,
  Quote,
  Send,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Check,
} from "lucide-react";

export default function Home() {
  const { setRole } = useRoleContext();
  const [emailInput, setEmailInput] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans">

      {/* ─── HEADER ──────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">

          <Link href="/"><AmanaLogo variant="dark" showTagline={false} /></Link>

          <nav className="hidden lg:flex items-center gap-8 text-[13px] font-semibold text-slate-600">
            <Link href="/" className="text-[#1D4ED8] font-bold border-b-2 border-[#F59E0B] pb-0.5">Home</Link>
            <button className="flex items-center gap-1 hover:text-[#1D4ED8] transition-colors">Features <ChevronDown className="w-3.5 h-3.5" /></button>
            <a href="#how-it-works" className="hover:text-[#1D4ED8] transition-colors">How It Works</a>
            <a href="#roles" className="hover:text-[#1D4ED8] transition-colors">Roles</a>
            <a href="#pricing" className="hover:text-[#1D4ED8] transition-colors">Pricing</a>
            <button className="flex items-center gap-1 hover:text-[#1D4ED8] transition-colors">Resources <ChevronDown className="w-3.5 h-3.5" /></button>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="outline" className="text-[13px] font-semibold border-slate-300 text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8] rounded-lg h-9 px-4 transition-colors">
                Log in
              </Button>
            </Link>
            <Link href="/register-school">
              <Button className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-[13px] font-bold rounded-lg h-9 px-5 gap-1.5 shadow-md transition-colors">
                Get Started Free <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>


      {/* ─── HERO (EXACT MATCH TO IMAGE) ─────────────────────────────────── */}
      <section className="relative bg-[#1E3A8A] text-white overflow-hidden">

        {/* Real library/desk photo background */}
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=10&q=1')`,
            display: "none",
          }}
        />
        {/* Deep blue gradient overlay with dot pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2240%22 height=%2240%22 viewBox=%220 0 40 40%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Ccircle cx=%2220%22 cy=%2220%22 r=%221%22 fill=%22rgba(255,255,255,0.08)%22/%3E%3C/svg%3E')] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8]/90 to-[#1E3A8A] pointer-events-none opacity-95" />

        {/* Bookshelf texture on far right */}
        <div
          className="absolute inset-y-0 right-0 w-1/2 bg-cover bg-center opacity-25 mix-blend-luminosity pointer-events-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=60&w=900&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-r from-[#1D4ED8] to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* LEFT: Text Content */}
            <div className="space-y-7 lg:pr-4">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E40AF]/80 border border-blue-400/30 text-[12px] font-semibold text-blue-100 backdrop-blur-sm shadow">
                <span>🇰🇪</span> Built for Kenyan Schools
              </div>

              {/* Headline */}
              <h1 className="text-[40px] sm:text-[48px] lg:text-[52px] font-bold leading-[1.15] tracking-tight">
                The Trusted Library<br />
                Management System<br />
                for <span className="text-[#F59E0B]">Kenyan Schools</span>
              </h1>

              {/* Subtext */}
              <p className="text-[15px] text-blue-100 leading-relaxed max-w-lg font-medium">
                Amana helps schools manage books, track usage, automate fines and payments, and make data-driven decisions — so learners read more and leaders worry less.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-1">
                <Link href="/register-school">
                  <Button className="bg-[#F59E0B] hover:bg-[#FBBF24] text-[#1E3A8A] font-bold text-[14px] h-12 px-7 rounded-xl gap-2 shadow-lg transition-colors">
                    Get Started Free <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <a href="#how-it-works">
                  <Button variant="outline" className="border-blue-300/50 text-white hover:bg-white/10 font-semibold text-[14px] h-12 px-6 rounded-xl gap-2 transition-colors backdrop-blur-sm">
                    <Calendar className="w-4 h-4 text-[#F59E0B]" strokeWidth={1.5} /> Book a Demo
                  </Button>
                </a>
              </div>

              {/* Trust Trio */}
              <div className="flex flex-wrap gap-6 pt-2 text-[13px] font-semibold text-blue-100 border-t border-blue-400/20 pt-6">
                <span className="flex items-center gap-2"><Lock className="w-4 h-4 text-blue-300" strokeWidth={1.5} /> Secure & Reliable</span>
                <span className="flex items-center gap-2"><ThumbsUp className="w-4 h-4 text-blue-300" strokeWidth={1.5} /> Easy to Use</span>
                <span className="flex items-center gap-2"><Award className="w-4 h-4 text-blue-300" strokeWidth={1.5} /> Built for Schools</span>
              </div>
            </div>

            {/* RIGHT: Mockup Visual blending into the bookshelf background */}
            <div className="relative w-full h-[400px] lg:h-[460px] flex items-end justify-center lg:justify-end pb-8">
              
              {/* Wooden Desk Surface Base */}
              <div className="absolute bottom-4 left-0 right-0 h-28 bg-gradient-to-t from-[#2c1d11] via-[#3d2a1c] to-[#1E3A8A]/10 border-t border-[#F59E0B]/20 rounded-xl shadow-2xl pointer-events-none z-0" />
              
              {/* Stacked Books Visual (Left of Laptop) */}
              <div className="absolute left-4 bottom-10 z-10 hidden sm:flex flex-col gap-0.5">
                {/* Top Book (Yellow/Gold) */}
                <div className="w-[140px] h-[32px] bg-gradient-to-r from-[#D97706] to-[#F59E0B] rounded-l-md rounded-r-sm border-y border-[#F59E0B]/30 shadow-md relative flex items-center pl-3">
                  <div className="w-1.5 h-full bg-[#B45309] absolute left-0 top-0 rounded-l-md" />
                  <div className="w-2.5 h-[28px] bg-white absolute right-1 top-0.5 rounded-sm opacity-90" />
                  <span className="text-[9px] font-bold text-amber-950/70 select-none">AMANA MANUAL</span>
                </div>
                {/* Middle Book (Dark Blue) */}
                <div className="w-[155px] h-[36px] bg-gradient-to-r from-[#1E3A8A] to-[#1D4ED8] rounded-l-md rounded-r-sm border-y border-blue-400/20 shadow-md relative flex items-center pl-3">
                  <div className="w-1.5 h-full bg-[#172554] absolute left-0 top-0 rounded-l-md" />
                  <div className="w-2.5 h-[32px] bg-white absolute right-1 top-0.5 rounded-sm opacity-90" />
                  <span className="text-[9px] font-bold text-blue-200 select-none">VOL. II - RECORDS</span>
                </div>
                {/* Bottom Book (Deep Brown/Black) */}
                <div className="w-[170px] h-[40px] bg-gradient-to-r from-[#18181b] to-[#27272a] rounded-l-md rounded-r-sm border-y border-zinc-700/30 shadow-lg relative flex items-center pl-3">
                  <div className="w-1.5 h-full bg-[#09090b] absolute left-0 top-0 rounded-l-md" />
                  <div className="w-3 h-[36px] bg-white absolute right-1 top-0.5 rounded-sm opacity-95" />
                  <span className="text-[9px] font-bold text-zinc-400 select-none">REGISTERED SCHOOLS</span>
                </div>
              </div>

              {/* Laptop & Screen Mockup (Center) */}
              <div className="relative w-full max-w-[430px] z-10">
                {/* Bezel */}
                <div className="relative bg-[#0f172a] rounded-t-[20px] border-[10px] border-[#0f172a] shadow-2xl overflow-hidden ring-1 ring-white/20">
                  <div className="aspect-[16/10] relative bg-white flex items-center justify-center">
                    {/* Screen content */}
                    <div className="flex flex-col items-center justify-center gap-4 p-8 text-center bg-slate-50 w-full h-full">
                      {/* Logo is enlarged */}
                      <AmanaLogo variant="dark" showTagline={false} className="scale-[1.4]" />
                      <p className="text-[#1D4ED8] text-[12px] font-bold mt-3 select-none">
                        Every book. Every fine.<br />Fully transparent.
                      </p>
                    </div>
                    {/* Web Camera */}
                    <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#1e293b]" />
                  </div>
                </div>
                {/* Lower chassis / Keyboard base */}
                <div className="h-[14px] bg-gradient-to-b from-[#e2e8f0] to-[#cbd5e1] rounded-b-[20px] shadow-2xl relative">
                  {/* Laptop indentation track */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[35%] h-[3px] bg-[#94a3b8] rounded-b-md" />
                </div>
              </div>

              {/* Branded Mug (Right of Laptop) */}
              <div className="absolute right-2 bottom-10 z-10 hidden sm:flex flex-col items-center">
                {/* Mug handle */}
                <div className="absolute right-[-8px] top-4 w-[16px] h-[24px] border-[3px] border-[#f1f5f9] border-l-transparent rounded-r-full shadow-md z-0" />
                {/* Mug Body */}
                <div className="w-[50px] h-[58px] bg-gradient-to-b from-white to-[#f1f5f9] rounded-b-[12px] rounded-t-[4px] border border-slate-200 shadow-xl relative z-10 flex flex-col items-center justify-center pt-2">
                  {/* Mug logo badge */}
                  <div className="scale-[0.25] opacity-90 -mt-1.5">
                    <AmanaLogo variant="dark" showTagline={false} />
                  </div>
                </div>
                {/* Coffee top line inside (if seen from top, but this is a side view so bottom shadow is enough) */}
                <div className="w-[44px] h-[3px] bg-slate-300/40 rounded-full blur-[1px] -mt-[1px]" />
              </div>

              {/* Live Status Badge (Overlay Bottom Right) */}
              <div className="absolute bottom-1 right-2 sm:-right-4 bg-[#1E3A8A]/95 border border-blue-400/30 rounded-2xl py-3 px-5 flex items-center justify-between gap-6 shadow-2xl backdrop-blur-md min-w-[290px] z-20 hover:border-[#F59E0B]/50 transition-colors">
                <div>
                  <div className="text-[11px] font-semibold text-blue-200">Live System Status</div>
                  <div className="text-[13px] font-bold text-white flex items-center gap-2 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse" />
                    All Systems Operational
                  </div>
                </div>
                <Link href="/login" className="text-[12px] font-bold text-[#F59E0B] hover:text-[#FBBF24] whitespace-nowrap transition-colors border-l border-white/10 pl-4">
                  View status →
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* ─── STATS BAR ───────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-10 sm:-mt-12 w-full">
        <div className="bg-white border border-slate-200 shadow-2xl rounded-2xl px-6 py-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 divide-x divide-slate-100">

          {[
            { icon: Building2, num: "500+", label: "Schools", sub: "Across Kenya" },
            { icon: Users, num: "50,000+", label: "Students", sub: "Reading more" },
            { icon: BookOpen, num: "1M+", label: "Books Managed", sub: "Tracked in real-time" },
            { icon: ShieldCheck, num: "99.9%", label: "Uptime", sub: "Reliable & consistent" },
            { icon: Lock, num: "100%", label: "Data Secure", sub: "Your data, protected" },
          ].map(({ icon: Icon, num, label, sub }, i) => (
            <div key={i} className={`flex items-center gap-3 ${i > 0 ? "pl-6" : ""}`}>
              <Icon className="w-7 h-7 text-[#1D4ED8] shrink-0" strokeWidth={1.5} />
              <div>
                <div className="text-[20px] font-extrabold text-slate-900 leading-none">{num}</div>
                <div className="text-[11px] font-bold text-slate-800 mt-1">{label}</div>
                <div className="text-[10px] text-slate-500 font-medium">{sub}</div>
              </div>
            </div>
          ))}

          <div className="pl-6 flex items-center gap-3">
            <div className="text-[28px]">🇰🇪</div>
            <div>
              <div className="text-[11px] font-bold text-slate-900">Proudly made</div>
              <div className="text-[11px] font-bold text-[#1D4ED8]">for Kenyan Schools</div>
              <div className="text-[10px] text-slate-500 font-medium">by Kenyans</div>
            </div>
          </div>

        </div>
      </div>


      {/* ─── FEATURES ────────────────────────────────────────────────────── */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">

        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200">
            <span className="text-[11px] font-bold text-[#1D4ED8] tracking-widest uppercase">EVERYTHING YOU NEED</span>
          </div>
          <h2 className="text-[34px] font-bold text-slate-900 tracking-tight">Powerful features. Simple to use.</h2>
          <p className="text-[15px] text-slate-600 max-w-2xl mx-auto font-medium">
            A complete solution to manage your school library with ease, accuracy and transparency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {[
            { icon: BookOpen,   color: "blue",   title: "Manage Books",          desc: "Catalog, organise and track all your books, resources and journals.", bullets: ["ISBN scan & manual entry", "Bulk import & export", "Track stock in real-time"] },
            { icon: RefreshCw, color: "indigo",  title: "Track Loans & Returns", desc: "Monitor borrowed books, due dates, renewals and return history.", bullets: ["Issue & return books", "Due date reminders", "Overdue tracking"] },
            { icon: DollarSign,color: "amber",   title: "Automate Fines",        desc: "Set rules, calculate fines automatically and collect payments.", bullets: ["Fair fine calculation", "Grace periods", "Paystack payments"] },
            { icon: BarChart3, color: "purple",  title: "Reports & Insights",    desc: "Get insightful reports on usage, fines, popular books and performance.", bullets: ["Custom dashboards", "Exportable reports", "Data-driven decisions"] },
            { icon: ShieldCheck,color: "emerald",title: "Secure & Compliant",    desc: "Role-based access, data protection and automated backups.", bullets: ["Role permissions", "Encrypted data", "Auto backups"] },
            { icon: Bell,      color: "rose",    title: "Smart Notifications",   desc: "Send due date reminders and alerts via email, SMS or in-app.", bullets: ["Email & SMS alerts", "In-app notifications", "Parent notifications"] },
          ].map(({ icon: Icon, color, title, desc, bullets }) => {
            const colorMap: Record<string, string> = {
              blue: "bg-blue-50 text-blue-600", indigo: "bg-indigo-50 text-indigo-600",
              amber: "bg-amber-50 text-amber-600", purple: "bg-purple-50 text-purple-600",
              emerald: "bg-emerald-50 text-emerald-600", rose: "bg-rose-50 text-rose-600",
            };
            const linkColor: Record<string, string> = {
              blue: "text-blue-600 hover:text-blue-700", indigo: "text-indigo-600 hover:text-indigo-700",
              amber: "text-amber-600 hover:text-amber-700", purple: "text-purple-600 hover:text-purple-700",
              emerald: "text-emerald-600 hover:text-emerald-700", rose: "text-rose-600 hover:text-rose-700",
            };
            return (
              <div key={title} className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-5">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${colorMap[color]}`}>
                  <Icon className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-[17px] font-bold text-slate-900">{title}</h3>
                  <p className="text-[13px] text-slate-500 leading-relaxed font-medium">{desc}</p>
                </div>
                <ul className="space-y-2.5 border-t border-slate-100 pt-4 flex-1">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5 text-[13px] text-slate-700 font-medium">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <Link href="/login" className={`text-[13px] font-bold inline-flex items-center gap-1 ${linkColor[color]}`}>
                  Learn more →
                </Link>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-12">
          <Link href="/register-school">
            <Button className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-[14px] h-12 px-8 rounded-xl gap-2 shadow-md transition-colors">
              Explore All Features <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>


      {/* ─── ROLES ───────────────────────────────────────────────────────── */}
      <section id="roles" className="py-20 bg-[#EFF6FF] border-y border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center">
            <h2 className="text-[32px] font-bold text-slate-900">Built for every role in your school</h2>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap justify-center gap-4">
            {[
              { icon: UserCheck, label: "Students", desc: "Borrow, return and track your books." },
              { icon: BookOpen, label: "Librarians", desc: "Manage books, users and library operations." },
              { icon: GraduationCap, label: "Teachers", desc: "Recommend books and support reading culture." },
              { icon: Users, label: "Parents", desc: "Monitor reading and outstanding fines." },
              { icon: Building2, label: "School Leaders", desc: "Make data-driven decisions with insights." },
              { icon: Settings, label: "System Admins", desc: "Manage settings, users and integrations." },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="bg-white border border-slate-200 p-6 rounded-2xl flex items-start gap-4 flex-1 min-w-[180px] shadow-sm hover:shadow-md hover:border-blue-300 transition-all">
                <Icon className="w-7 h-7 text-[#1D4ED8] shrink-0" strokeWidth={1.5} />
                <div>
                  <h4 className="font-bold text-[15px] text-slate-900">{label}</h4>
                  <p className="text-[12px] text-slate-500 leading-tight mt-1 font-medium">{desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ─── SOCIAL PROOF & TESTIMONIAL ──────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div className="space-y-6">
            <h3 className="text-[30px] font-bold text-slate-900 tracking-tight">Trusted by schools across Kenya</h3>
            <p className="text-[15px] text-slate-600 font-medium">Hundreds of schools already use Amana to streamline their library operations.</p>

            <div className="flex flex-wrap gap-3 pt-2">
              {[
                { abbr: "MHS", bg: "#1D4ED8", text: "#F59E0B", name: "Mang'u High" },
                { abbr: "SBC", bg: "#991B1B", text: "#fff", name: "Starehe" },
                { abbr: "AHS", bg: "#14532D", text: "#fff", name: "Alliance" },
                { abbr: "LHS", bg: "#1D4ED8", text: "#F59E0B", name: "Lenana" },
                { abbr: "KAB", bg: "#581C87", text: "#fff", name: "Kabarak" },
                { abbr: "KSS", bg: "#78350F", text: "#fde68a", name: "Kenya High" },
              ].map(({ abbr, bg, text, name }) => (
                <div key={abbr} className="flex flex-col items-center gap-1">
                  <div className="w-14 h-14 rounded-xl border border-slate-200 shadow-sm flex items-center justify-center"
                    style={{ backgroundColor: bg }}>
                    <span className="font-bold text-[11px]" style={{ color: text }}>{abbr}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-semibold">{name}</span>
                </div>
              ))}
            </div>

            <Link href="/login" className="inline-flex items-center gap-1 text-[14px] font-bold text-[#1D4ED8] hover:underline">
              See all schools →
            </Link>
          </div>

          <div className="bg-slate-50 rounded-3xl p-10 border border-slate-100 flex flex-col gap-6 relative">
            <div className="text-[64px] leading-none text-[#1D4ED8] font-serif select-none">"</div>
            <p className="text-[18px] font-medium text-slate-800 leading-relaxed italic -mt-8">
              Amana has transformed the way we manage our library. It's easy to use, reliable and our students love it.
            </p>
            <div className="flex items-center gap-4 border-t border-slate-200 pt-5">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
                alt="Mr. John Mwangi"
                className="w-12 h-12 rounded-full object-cover shadow"
              />
              <div>
                <h4 className="font-bold text-[15px] text-slate-900">Mr. John Mwangi</h4>
                <p className="text-[13px] text-slate-500 font-medium">Principal, Mang'u High School</p>
              </div>
            </div>
            <div className="absolute bottom-8 right-10 flex gap-2">
              <span className="w-2 h-2 rounded-full bg-[#1D4ED8]" />
              <span className="w-2 h-2 rounded-full bg-slate-300" />
              <span className="w-2 h-2 rounded-full bg-slate-300" />
            </div>
          </div>

        </div>
      </section>


      {/* ─── HOW IT WORKS + CTA ──────────────────────────────────────────── */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">

          {/* Timeline */}
          <div className="space-y-10">
            <div>
              <h3 className="text-[28px] font-bold text-slate-900">How Amana works</h3>
              <p className="text-[14px] text-slate-500 font-medium mt-1">Get started in minutes and see results immediately.</p>
            </div>

            <div className="relative flex items-start justify-between min-w-0 gap-2">
              <div className="absolute top-[22px] left-6 right-6 h-[2px] bg-blue-100 z-0" />
              {[
                { n: 1, title: "Sign Up", desc: "Create your school account." },
                { n: 2, title: "Add Books", desc: "Catalog your books." },
                { n: 3, title: "Issue & Track", desc: "Issue and monitor books." },
                { n: 4, title: "Automate Fines", desc: "Set rules, collect payments." },
                { n: 5, title: "Get Insights", desc: "Generate reports." },
              ].map(({ n, title, desc }) => (
                <div key={n} className="relative z-10 flex flex-col items-center text-center flex-1 px-1">
                  <div className="w-11 h-11 rounded-full bg-[#1D4ED8] text-white font-bold text-[14px] flex items-center justify-center border-4 border-white shadow-md">
                    {n}
                  </div>
                  <h4 className="font-bold text-[12px] text-slate-900 mt-3">{title}</h4>
                  <p className="text-[11px] text-slate-500 leading-tight mt-1 font-medium">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Block */}
          <div id="pricing" className="bg-[#1D4ED8] text-white rounded-3xl p-10 sm:p-12 shadow-2xl">
            <div className="text-center space-y-3 pb-8">
              <h3 className="text-[26px] font-bold">Ready to simplify your school library?</h3>
              <p className="text-[14px] text-blue-100 font-medium">Join Amana today and experience the difference.</p>
            </div>
            <div className="flex flex-col items-center gap-5 border-t border-white/20 pt-8">
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/register-school">
                  <Button className="bg-[#F59E0B] hover:bg-[#FBBF24] text-[#1E3A8A] font-bold text-[14px] h-12 px-7 rounded-xl gap-2 shadow-lg transition-colors">
                    Get Started Free →
                  </Button>
                </Link>
                <a href="#how-it-works">
                  <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 font-semibold text-[14px] h-12 px-6 rounded-xl gap-2 transition-colors">
                    <Calendar className="w-4 h-4" /> Book a Demo
                  </Button>
                </a>
              </div>
              <div className="flex flex-wrap justify-center gap-5 text-[12px] text-blue-100 font-semibold">
                <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#F59E0B]" /> Free 14-day trial</span>
                <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#F59E0B]" /> No credit card</span>
                <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#F59E0B]" /> Cancel anytime</span>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* ─── FOOTER ──────────────────────────────────────────────────────── */}
      <footer className="bg-[#1E3A8A] text-slate-300 border-t border-blue-900 pt-16 pb-8 px-4 sm:px-6 lg:px-8 mt-8">
        <div className="max-w-7xl mx-auto space-y-12">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">

            <div className="lg:col-span-4 space-y-5">
              <AmanaLogo variant="light" />
              <div className="text-[13px] font-medium text-white">Every book. Every fine. Fully transparent.</div>
              <p className="text-[12px] text-blue-200 leading-relaxed font-normal">
                Empowering Kenyan schools to manage books, improve accountability and build a culture of reading.
              </p>
              <div className="flex gap-2 pt-1">
                {[Facebook, Twitter, Linkedin, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="w-8 h-8 rounded-full border border-blue-700 flex items-center justify-center hover:text-[#F59E0B] hover:border-[#F59E0B] transition-colors">
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>

            {[
              { title: "Product", links: ["Features", "How It Works", "Roles", "Pricing"] },
              { title: "Resources", links: ["Help Center", "Guides", "Blog", "FAQs"] },
              { title: "Company", links: ["About Us", "Contact Us", "Careers", "Privacy Policy"] },
            ].map(({ title, links }) => (
              <div key={title} className="lg:col-span-2 space-y-4">
                <h4 className="font-bold text-white text-[14px]">{title}</h4>
                <ul className="space-y-3 text-[13px] text-blue-200 font-medium">
                  {links.map((l) => (
                    <li key={l}><a href="#" className="hover:text-[#F59E0B] transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-bold text-white text-[14px]">Stay Updated</h4>
              <p className="text-[12px] text-blue-200 font-medium">Get the latest news and tips from Amana.</p>
              <form onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }} className="space-y-2">
                <div className="relative">
                  <Input type="email" value={emailInput} onChange={(e) => setEmailInput(e.target.value)} placeholder="Enter your email"
                    className="h-10 text-[13px] rounded-lg border-blue-700 bg-blue-900/60 text-white pr-10 placeholder:text-blue-300 focus:border-[#F59E0B]" required />
                  <button type="submit" className="absolute right-3 top-2.5 text-blue-300 hover:text-[#F59E0B] transition-colors"><Send className="w-4 h-4" /></button>
                </div>
                {subscribed && <p className="text-[11px] text-emerald-400 font-semibold">✓ Subscribed!</p>}
              </form>
            </div>

          </div>

          <div className="border-t border-blue-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-blue-300 font-medium">
            <div className="flex items-center gap-2">
              <span>🇰🇪</span>
              <span className="font-bold text-white">Proudly Built in Kenya</span>
            </div>
            <div className="flex gap-5">
              <Link href="/privacy" className="hover:text-[#F59E0B] transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-[#F59E0B] transition-colors">Terms of Use</Link>
              <Link href="/help" className="hover:text-[#F59E0B] transition-colors">Help Center</Link>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}

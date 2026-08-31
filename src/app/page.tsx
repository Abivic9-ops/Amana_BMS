"use client";

import React from "react";
import Link from "next/link";
import { useRoleContext } from "@/context/role-context";
import { USER_ROLES, UserRole } from "@/lib/constants";
import {
  BookOpen,
  ShieldCheck,
  Building2,
  Users,
  GraduationCap,
  User,
  ArrowRight,
  CheckCircle2,
  Lock,
  QrCode,
  CreditCard
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const { setRole } = useRoleContext();

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {/* Navigation Header */}
      <header className="border-b border-slate-800 px-6 py-4 flex items-center justify-between max-w-7xl w-full mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center font-bold text-white shadow-lg text-xl">
            A
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight leading-none text-white">AMANA BMS</h1>
            <p className="text-xs text-slate-400">Book Management & Accountability</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="outline" className="border-slate-700 text-slate-200 hover:bg-slate-800">
              Sign In
            </Button>
          </Link>
          <Link href="/register-school">
            <Button className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold">
              Register School
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 py-16 md:py-24 max-w-5xl mx-auto text-center flex flex-col items-center gap-6">
        <Badge variant="outline" className="border-emerald-500/50 bg-emerald-950/40 text-emerald-300 px-4 py-1 text-xs">
          Built for Kenyan Primary & Secondary Schools
        </Badge>

        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Every Book. Every Borrower. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-400">
            Zero Disputed Charges.
          </span>
        </h2>

        <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
          Amana eliminates book losses, arbitrary fines, and disputed returns by delivering a transparent, real-time, digitally accountable book ecosystem aligned with Ministry of Education policies.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link href="/register-school">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-500 text-white gap-2 font-semibold px-8">
              Register Your School <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="border-slate-700 text-slate-200 hover:bg-slate-800">
              Demo Portal Login
            </Button>
          </Link>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 w-full text-left">
          <div className="p-4 rounded-lg bg-slate-900/80 border border-slate-800">
            <QrCode className="w-6 h-6 text-emerald-400 mb-2" />
            <h4 className="font-semibold text-sm text-white">QR Identity Cards</h4>
            <p className="text-xs text-slate-400 mt-1">Signed HMAC-SHA256 bearer IDs for fast book room scanning.</p>
          </div>
          <div className="p-4 rounded-lg bg-slate-900/80 border border-slate-800">
            <CreditCard className="w-6 h-6 text-amber-400 mb-2" />
            <h4 className="font-semibold text-sm text-white">Paystack Fine Clearance</h4>
            <p className="text-xs text-slate-400 mt-1">Instant fine settlement via M-Pesa, card & bank transfer.</p>
          </div>
          <div className="p-4 rounded-lg bg-slate-900/80 border border-slate-800">
            <ShieldCheck className="w-6 h-6 text-teal-400 mb-2" />
            <h4 className="font-semibold text-sm text-white">School Data Isolation</h4>
            <p className="text-xs text-slate-400 mt-1">Strict multi-tenant security with zero cross-school data leak.</p>
          </div>
          <div className="p-4 rounded-lg bg-slate-900/80 border border-slate-800">
            <BookOpen className="w-6 h-6 text-indigo-400 mb-2" />
            <h4 className="font-semibold text-sm text-white">Ministry Textbooks</h4>
            <p className="text-xs text-slate-400 mt-1">Textbook inflow, distribution & term-end accountability PDF.</p>
          </div>
        </div>
      </section>

      {/* Role Portals Preview Cards */}
      <section className="px-6 py-12 bg-slate-900/60 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-white">Unified Role-Based Portals</h3>
            <p className="text-slate-400 text-sm mt-1">
              Select any role below to launch and preview its interactive portal view:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(Object.keys(USER_ROLES) as UserRole[]).map((role) => {
              const info = USER_ROLES[role];
              return (
                <Card key={role} className="bg-slate-900 border-slate-800 hover:border-emerald-500/50 transition">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="border-slate-700 text-slate-300">
                        {role.toUpperCase()}
                      </Badge>
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    </div>
                    <CardTitle className="text-white text-xl mt-2">{info.label}</CardTitle>
                    <CardDescription className="text-slate-400">{info.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Link
                      href={info.defaultRoute}
                      onClick={() => setRole(role)}
                    >
                      <Button className="w-full bg-slate-800 hover:bg-emerald-600 text-white justify-between group">
                        <span>Preview Portal View</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        © 2026 Amana BMS • Designed by Victor Mwendwa • Ministry of Education Policy Aligned
      </footer>
    </div>
  );
}

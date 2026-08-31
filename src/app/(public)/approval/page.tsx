"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AmanaLogo } from "@/components/ui/amana-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Building,
  User,
  Mail,
  Phone,
  ArrowRight,
} from "lucide-react";

export default function PrincipalApprovalPage() {
  const [decision, setDecision] = useState<"pending" | "approved" | "rejected">("pending");

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900">

      {/* ── HEADER ── Vibrant Blue */}
      <header className="bg-[#1E3A8A] text-white px-6 sm:px-10 py-5 flex items-center justify-between border-b border-blue-900 shadow-md">
        <AmanaLogo variant="light" showTagline={false} />
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-semibold text-blue-100">
          <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" strokeWidth={1.5} />
          Institutional Security Gate
        </div>
      </header>

      {/* ── MAIN BODY ── */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-10 space-y-6">

        {decision === "pending" && (
          <Card className="overflow-hidden shadow-xl border border-slate-200">

            {/* Card header with blue background */}
            <div className="bg-[#1D4ED8] text-white p-7">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-white/10 border border-white/20">
                  <ShieldCheck className="w-8 h-8 text-[#F59E0B]" strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="text-[22px] font-bold">Principal Endorsement Request</h2>
                  <p className="text-[13px] text-blue-100 mt-0.5 font-medium">
                    Review school registration details submitted by your Bookstorian.
                  </p>
                </div>
              </div>
            </div>

            <CardContent className="p-7 space-y-6">

              {/* Registration summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 space-y-2">
                  <h4 className="text-[11px] font-bold text-[#1D4ED8] uppercase tracking-wider">School Identity</h4>
                  <p className="font-bold text-[15px] text-slate-900">Machakos High School</p>
                  <p className="text-[13px] text-slate-500 font-medium">Public Secondary School • Machakos County</p>
                  <p className="text-[12px] font-mono text-slate-600">MOE Reg: MOE/SEC/2019/042</p>
                </div>
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 space-y-2">
                  <h4 className="text-[11px] font-bold text-[#1D4ED8] uppercase tracking-wider">Bookstorian Custodian</h4>
                  <p className="font-bold text-[15px] text-slate-900">Grace Wanjiku</p>
                  <p className="text-[13px] text-slate-500 font-medium">ID: 28941042 • 0712 345 678</p>
                  <p className="text-[13px] text-slate-500 font-medium">library@machakoshigh.ac.ke</p>
                </div>
              </div>

              {/* Info notice */}
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[13px] text-amber-900 font-medium leading-relaxed">
                <p className="font-bold text-amber-800">What happens upon endorsement?</p>
                <p className="mt-1 text-[12px]">
                  By clicking <strong>Approve & Activate</strong>, Machakos High School will be activated on Amana BMS. The Bookstorian will receive admin access to catalogue books and issue student identity cards.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button onClick={() => setDecision("approved")}
                  className="flex-1 h-12 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[14px] rounded-xl gap-2 shadow-md transition-colors">
                  <CheckCircle2 className="w-5 h-5" strokeWidth={1.5} /> Approve & Activate School
                </Button>
                <Button variant="outline" onClick={() => setDecision("rejected")}
                  className="flex-1 h-12 border-rose-300 text-rose-600 hover:bg-rose-50 font-bold text-[14px] rounded-xl gap-2 transition-colors">
                  <XCircle className="w-5 h-5" strokeWidth={1.5} /> Reject Registration
                </Button>
              </div>

            </CardContent>
          </Card>
        )}

        {decision === "approved" && (
          <Card className="shadow-xl border-emerald-200 p-10 text-center space-y-5">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" strokeWidth={1.5} />
            </div>
            <h2 className="text-[26px] font-bold text-slate-900">School Activated Successfully!</h2>
            <p className="text-[14px] text-slate-600 font-medium max-w-md mx-auto leading-relaxed">
              Machakos High School is now active on Amana BMS. Welcome emails and credentials have been sent to Bookstorian Grace Wanjiku and the Principal.
            </p>
            <div className="pt-2">
              <Link href="/login">
                <Button className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-[13px] rounded-xl h-11 px-7 gap-2 shadow-md transition-colors">
                  Proceed to Login <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </Card>
        )}

        {decision === "rejected" && (
          <Card className="shadow-xl border-rose-200 p-10 text-center space-y-5">
            <div className="w-20 h-20 rounded-full bg-rose-100 text-rose-600 mx-auto flex items-center justify-center">
              <XCircle className="w-10 h-10" strokeWidth={1.5} />
            </div>
            <h2 className="text-[26px] font-bold text-slate-900">Registration Rejected</h2>
            <p className="text-[14px] text-slate-600 font-medium max-w-md mx-auto leading-relaxed">
              The registration for Machakos High School has been rejected. The Bookstorian has been notified for review.
            </p>
            <div className="pt-2">
              <Link href="/">
                <Button variant="outline" className="font-bold text-[13px] rounded-xl h-11 border-slate-300">
                  Return to Homepage
                </Button>
              </Link>
            </div>
          </Card>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-[#1E3A8A] text-blue-100 text-[12px] px-8 py-4 flex items-center justify-between font-medium">
        <div className="text-blue-200">© 2026 Amana Book Management System. All rights reserved.</div>
        <div className="flex items-center gap-2 text-white font-bold"><span>🇰🇪</span> Proudly Built in Kenya</div>
      </footer>

    </div>
  );
}

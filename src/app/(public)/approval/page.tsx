"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AmanaLogo } from "@/components/ui/amana-logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Building,
  User,
  Mail,
  Phone,
  ArrowRight,
  AlertTriangle
} from "lucide-react";

export default function PrincipalApprovalPage() {
  const [decision, setDecision] = useState<"pending" | "approved" | "rejected">("pending");
  const [rejectReason, setRejectReason] = useState("");

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      
      {/* Header */}
      <header className="bg-[#071536] text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
        <AmanaLogo variant="light" />
        <Badge variant="outline" className="border-amber-500/50 bg-amber-950/40 text-amber-300 text-xs">
          Institutional Security Gate
        </Badge>
      </header>

      {/* Main Body */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-6 my-8 space-y-6">
        
        {decision === "pending" && (
          <Card className="border-slate-300 dark:border-slate-800 shadow-xl overflow-hidden">
            <div className="bg-[#071536] text-white p-6 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Principal Endorsement Request</h2>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Review school registration details submitted by your designated Bookstorian.
                  </p>
                </div>
              </div>
            </div>

            <CardContent className="p-6 space-y-6">
              
              {/* Registration Summary Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[10px] text-amber-600 dark:text-amber-400">
                    School Identity
                  </h4>
                  <div className="space-y-1">
                    <p className="font-bold text-sm text-slate-900 dark:text-white">Machakos High School</p>
                    <p className="text-slate-500">Public Secondary School • Machakos County</p>
                    <p className="font-mono text-slate-600 dark:text-slate-400">MOE Reg: MOE/SEC/2019/042</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[10px] text-amber-600 dark:text-amber-400">
                    Bookstorian Custodian
                  </h4>
                  <div className="space-y-1">
                    <p className="font-bold text-sm text-slate-900 dark:text-white">Grace Wanjiku</p>
                    <p className="text-slate-500">ID: 28941042 • 0712 345 678</p>
                    <p className="text-slate-500">library@machakoshigh.ac.ke</p>
                  </div>
                </div>
              </div>

              {/* Security Notice */}
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 space-y-1">
                <p className="font-bold">What happens upon endorsement?</p>
                <p className="text-[11px] leading-relaxed">
                  By clicking <strong>Approve & Activate</strong>, Machakos High School will be activated on Amana BMS. The Bookstorian will receive administrative privileges to catalogue books and issue student identity cards.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <Button
                  onClick={() => setDecision("approved")}
                  className="w-full sm:flex-1 h-12 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl gap-2 shadow-lg"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Approve & Activate School
                </Button>

                <Button
                  variant="outline"
                  onClick={() => setDecision("rejected")}
                  className="w-full sm:flex-1 h-12 border-rose-300 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950 font-bold text-sm rounded-xl gap-2"
                >
                  <XCircle className="w-5 h-5" />
                  Reject Registration
                </Button>
              </div>

            </CardContent>
          </Card>
        )}

        {/* DECISION RESULT: APPROVED */}
        {decision === "approved" && (
          <Card className="border-emerald-500 shadow-2xl p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">School Activated Successfully!</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              Machakos High School is now active. Welcome emails and setup credentials have been dispatched to Bookstorian Grace Wanjiku and Principal Dr. Ezekiel Mutua.
            </p>
            <div className="pt-4">
              <Link href="/login">
                <Button className="bg-[#071536] hover:bg-[#0a1f4d] text-white px-8 h-11 text-xs font-bold rounded-xl gap-2">
                  Proceed to Login <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </Card>
        )}

        {/* DECISION RESULT: REJECTED */}
        {decision === "rejected" && (
          <Card className="border-rose-500 shadow-2xl p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 mx-auto flex items-center justify-center">
              <XCircle className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">Registration Rejected</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              The registration request for Machakos High School has been rejected. The Bookstorian has been notified with your reason for review.
            </p>
            <div className="pt-4">
              <Link href="/">
                <Button variant="outline" className="text-xs font-bold rounded-xl">
                  Return to Homepage
                </Button>
              </Link>
            </div>
          </Card>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-[#071536] text-slate-300 text-xs px-6 py-4 flex items-center justify-between">
        <div>© 2026 Amana Book Management System. All rights reserved.</div>
        <div className="flex items-center gap-2 font-medium">
          <span>🇰🇪</span>
          <span>Proudly Built in Kenya</span>
        </div>
      </footer>

    </div>
  );
}

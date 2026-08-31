"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AmanaLogo } from "@/components/ui/amana-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Mail, CheckCircle2, KeyRound, ShieldCheck } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900">

      <div className="flex-1 flex flex-col lg:flex-row items-stretch">

        {/* ── LEFT PANEL ── Vibrant Blue */}
        <div className="lg:w-[42%] bg-[#1E3A8A] text-white p-8 sm:p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden shrink-0">

          {/* Dot grid */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2232%22 height=%2232%22 viewBox=%220 0 32 32%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Ccircle cx=%2216%22 cy=%2216%22 r=%221%22 fill=%22rgba(255,255,255,0.07)%22/%3E%3C/svg%3E')] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#1D4ED8]/30 to-transparent pointer-events-none" />

          <div className="relative z-10">
            <AmanaLogo variant="light" showTagline={false} />
          </div>

          <div className="relative z-10 my-10 space-y-6">

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-semibold text-blue-100">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" strokeWidth={1.5} /> Account Recovery
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.2]">
              Reset Your<br />
              <span className="text-[#F59E0B]">Amana Password.</span>
            </h2>

            <p className="text-[14px] text-blue-100 leading-relaxed font-medium max-w-sm">
              Enter your registered email address and we'll dispatch a secure, single-use password reset link to your inbox.
            </p>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-[13px] text-blue-100 space-y-2 font-medium">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#F59E0B]/20 text-[#F59E0B] flex items-center justify-center text-[10px] font-bold shrink-0">1</div>
                Enter your email below
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#F59E0B]/20 text-[#F59E0B] flex items-center justify-center text-[10px] font-bold shrink-0">2</div>
                Check your inbox for the reset link
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#F59E0B]/20 text-[#F59E0B] flex items-center justify-center text-[10px] font-bold shrink-0">3</div>
                Set a new secure password
              </div>
            </div>
          </div>

          <div className="relative z-10 border-t border-white/10 pt-4 text-[11px] text-blue-200 font-mono">
            Amana Account Recovery Engine
          </div>
        </div>

        {/* ── RIGHT PANEL ── Form */}
        <div className="lg:w-[58%] bg-white p-8 sm:p-10 lg:p-14 flex flex-col">

          <div className="mb-8">
            <Link href="/login">
              <Button variant="outline" size="sm" className="gap-1.5 rounded-full text-[12px] font-semibold border-slate-200 shadow-sm">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
              </Button>
            </Link>
          </div>

          <div className="max-w-md w-full mx-auto space-y-7 my-auto">

            {!submitted ? (
              <>
                <div>
                  <h2 className="text-[28px] font-bold text-slate-900 tracking-tight">Forgot Password?</h2>
                  <p className="text-[14px] text-slate-500 font-medium mt-1">
                    No worries! Enter your email to receive recovery instructions.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-[13px] font-semibold text-slate-800">Email Address</Label>
                    <div className="relative">
                      <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" strokeWidth={1.5} />
                      <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your registered email" className="pl-10 h-11 text-[13px] rounded-xl border-slate-300 font-medium" required />
                    </div>
                  </div>

                  <Button type="submit" className="w-full h-12 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-[14px] rounded-xl shadow-md transition-colors gap-2">
                    <KeyRound className="w-4 h-4" /> Send Reset Link
                  </Button>

                  <div className="text-center text-[13px] text-slate-500 font-medium">
                    Remembered your password?{" "}
                    <Link href="/login" className="font-bold text-[#1D4ED8] hover:underline">Sign In</Link>
                  </div>
                </form>
              </>
            ) : (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" strokeWidth={1.5} />
                </div>
                <h3 className="text-[22px] font-bold text-slate-900">Reset Email Dispatched!</h3>
                <p className="text-[13px] text-slate-600 font-medium leading-relaxed">
                  We've sent password recovery instructions to <strong className="text-slate-900">{email}</strong>. Please check your inbox and follow the link.
                </p>
                <div className="pt-2">
                  <Link href="/login">
                    <Button className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-[13px] rounded-xl h-10 px-6 transition-colors">
                      Return to Sign In
                    </Button>
                  </Link>
                </div>
              </div>
            )}

          </div>
          <div />
        </div>

      </div>

      {/* Footer */}
      <footer className="bg-[#1E3A8A] text-blue-100 text-[12px] px-8 py-4 flex items-center justify-between font-medium">
        <div className="text-blue-200">© 2026 Amana Book Management System. All rights reserved.</div>
        <div className="flex items-center gap-2 text-white font-bold"><span>🇰🇪</span> Proudly Built in Kenya</div>
      </footer>

    </div>
  );
}

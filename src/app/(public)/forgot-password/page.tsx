"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AmanaLogo } from "@/components/ui/amana-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Mail, CheckCircle2, KeyRound } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      
      <div className="flex-1 flex flex-col lg:flex-row items-stretch">
        
        {/* Left Hero Banner */}
        <div className="lg:w-5/12 bg-[#071536] text-white p-6 sm:p-10 lg:p-12 flex flex-col justify-between relative overflow-hidden rounded-b-3xl lg:rounded-r-[3rem] lg:rounded-bl-none shadow-2xl">
          <div className="relative z-10">
            <AmanaLogo variant="light" />
          </div>

          <div className="relative z-10 my-8 space-y-4">
            <Badge variant="outline" className="border-amber-500/50 bg-amber-950/40 text-amber-300">
              Account Recovery
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Reset Your <br />
              <span className="text-[#F5A623]">Amana Password.</span>
            </h2>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              Enter your registered email address and we will dispatch a secure, single-use password reset link.
            </p>
          </div>

          <div className="relative z-10 text-xs text-slate-400 border-t border-white/10 pt-4">
            Amana Account Recovery Engine
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:w-7/12 p-6 sm:p-10 lg:p-14 flex flex-col justify-between items-center">
          
          <div className="w-full flex items-center justify-between mb-6 max-w-md">
            <Link href="/login">
              <Button variant="outline" size="sm" className="gap-1.5 rounded-full text-xs font-medium border-slate-300">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
              </Button>
            </Link>
          </div>

          <div className="w-full max-w-md space-y-6">

            {!submitted ? (
              <>
                <div>
                  <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                    Forgot Password?
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    No worries! Enter your email to receive recovery instructions.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-xs font-semibold">Email Address</Label>
                    <div className="relative">
                      <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your registered email"
                        className="pl-9 h-10 text-xs rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-11 bg-[#071536] hover:bg-[#0a1f4d] text-white font-bold text-xs rounded-xl shadow-lg"
                  >
                    Send Reset Link
                  </Button>
                </form>
              </>
            ) : (
              <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Reset Email Dispatched!</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  We have sent password recovery instructions to <strong>{email}</strong>. Please check your inbox and follow the link.
                </p>
                <div className="pt-2">
                  <Link href="/login">
                    <Button variant="outline" className="text-xs font-bold rounded-xl">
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

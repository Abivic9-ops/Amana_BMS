"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AmanaLogo } from "@/components/ui/amana-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { KENYAN_COUNTIES } from "@/lib/constants";
import {
  ArrowLeft,
  ArrowRight,
  User,
  Mail,
  Phone,
  Building,
  MapPin,
  CheckCircle2,
  Lock,
  Upload,
  ShieldCheck,
  Building2,
  BookOpen
} from "lucide-react";

export default function RegisterSchoolPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [bookstorianName, setBookstorianName] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const [schoolName, setSchoolName] = useState("");
  const [county, setCounty] = useState("Nairobi");
  const [subCounty, setSubCounty] = useState("");
  const [schoolType, setSchoolType] = useState("private");
  const [educationLevel, setEducationLevel] = useState("secondary");
  const [moeRegNumber, setMoeRegNumber] = useState("");

  const [principalName, setPrincipalName] = useState("");
  const [principalEmail, setPrincipalEmail] = useState("");
  const [principalPhone, setPrincipalPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((step + 1) as 2 | 3);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      router.push("/approval?status=submitted");
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      
      {/* Top Split Viewport */}
      <div className="flex-1 flex flex-col lg:flex-row items-stretch">

        {/* LEFT COLUMN: Dark Navy Hero */}
        <div className="lg:w-5/12 bg-[#071536] text-white p-6 sm:p-10 lg:p-12 flex flex-col justify-between relative overflow-hidden rounded-b-3xl lg:rounded-r-[3rem] lg:rounded-bl-none shadow-2xl">
          
          <div className="relative z-10">
            <AmanaLogo variant="light" />
          </div>

          <div className="relative z-10 my-8 space-y-6">
            <Badge variant="outline" className="border-amber-500/50 bg-amber-950/40 text-amber-300">
              Step {step} of 3 • School Registration
            </Badge>

            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Digitize Your School’s <br />
              <span className="text-[#F5A623]">Bookroom Operations.</span>
            </h2>

            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              Join Kenya's leading primary and secondary schools in maintaining 100% book accountability and eliminating lost inventory.
            </p>

            {/* Step Progress Indicators */}
            <div className="space-y-3 pt-4">
              <div className={`p-3 rounded-xl border flex items-center gap-3 transition-all ${step === 1 ? "bg-white/10 border-amber-500 text-white font-bold" : "bg-white/5 border-white/10 text-slate-400"}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-400"}`}>
                  1
                </div>
                <div>
                  <h4 className="text-xs font-semibold">Bookstorian Personal Info</h4>
                  <p className="text-[11px] text-slate-400">Custodian account & contact details</p>
                </div>
              </div>

              <div className={`p-3 rounded-xl border flex items-center gap-3 transition-all ${step === 2 ? "bg-white/10 border-amber-500 text-white font-bold" : "bg-white/5 border-white/10 text-slate-400"}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-400"}`}>
                  2
                </div>
                <div>
                  <h4 className="text-xs font-semibold">School & Campus Details</h4>
                  <p className="text-[11px] text-slate-400">Location, Ministry reg & level</p>
                </div>
              </div>

              <div className={`p-3 rounded-xl border flex items-center gap-3 transition-all ${step === 3 ? "bg-white/10 border-amber-500 text-white font-bold" : "bg-white/5 border-white/10 text-slate-400"}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step === 3 ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-400"}`}>
                  3
                </div>
                <div>
                  <h4 className="text-xs font-semibold">Principal Approval Gate</h4>
                  <p className="text-[11px] text-slate-400">Principal contact for endorsement</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 text-xs text-slate-400 border-t border-white/10 pt-4 flex items-center justify-between">
            <span>Powered by Amana BMS</span>
            <span className="text-amber-400">Secure Institutional Onboarding</span>
          </div>
        </div>


        {/* RIGHT COLUMN: Multi-Step Registration Form */}
        <div className="lg:w-7/12 p-6 sm:p-10 lg:p-14 flex flex-col justify-between items-center">
          
          <div className="w-full flex items-center justify-between mb-6 max-w-xl">
            <Link href="/login">
              <Button variant="outline" size="sm" className="gap-1.5 rounded-full text-xs font-medium border-slate-300">
                <ArrowLeft className="w-3.5 h-3.5" /> Already registered? Sign In
              </Button>
            </Link>

            <Badge variant="outline" className="border-amber-500/40 text-amber-600 dark:text-amber-400 text-xs">
              Step {step} of 3
            </Badge>
          </div>

          <div className="w-full max-w-xl space-y-6">

            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                {step === 1 && "1. Bookstorian Details"}
                {step === 2 && "2. School Information"}
                {step === 3 && "3. Principal Contact for Endorsement"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                {step === 1 && "Set up your school book custodian account details."}
                {step === 2 && "Enter school level, Ministry registration, and location."}
                {step === 3 && "An activation request email will be dispatched to your Principal."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* STEP 1: BOOKSTORIAN INFO */}
              {step === 1 && (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Bookstorian Full Name</Label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                      <Input
                        type="text"
                        value={bookstorianName}
                        onChange={(e) => setBookstorianName(e.target.value)}
                        placeholder="e.g. Grace Wanjiku"
                        className="pl-9 h-10 text-xs rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold">National ID / Staff Number</Label>
                      <Input
                        type="text"
                        value={nationalId}
                        onChange={(e) => setNationalId(e.target.value)}
                        placeholder="e.g. 28941042"
                        className="h-10 text-xs rounded-xl"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold">Mobile Phone Number</Label>
                      <div className="relative">
                        <Phone className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                        <Input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. 0712345678"
                          className="pl-9 h-10 text-xs rounded-xl"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Email Address</Label>
                    <div className="relative">
                      <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. bookstorian@school.ac.ke"
                        className="pl-9 h-10 text-xs rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Create Password</Label>
                    <div className="relative">
                      <Lock className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                      <Input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="At least 8 characters"
                        className="pl-9 h-10 text-xs rounded-xl"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: SCHOOL INFO */}
              {step === 2 && (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Official School Name</Label>
                    <div className="relative">
                      <Building className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                      <Input
                        type="text"
                        value={schoolName}
                        onChange={(e) => setSchoolName(e.target.value)}
                        placeholder="e.g. Machakos High School"
                        className="pl-9 h-10 text-xs rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold">County</Label>
                      <select
                        value={county}
                        onChange={(e) => setCounty(e.target.value)}
                        className="w-full h-10 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3"
                      >
                        {KENYAN_COUNTIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold">Sub-County</Label>
                      <Input
                        type="text"
                        value={subCounty}
                        onChange={(e) => setSubCounty(e.target.value)}
                        placeholder="e.g. Machakos Central"
                        className="h-10 text-xs rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold">School Category</Label>
                      <select
                        value={schoolType}
                        onChange={(e) => setSchoolType(e.target.value)}
                        className="w-full h-10 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3"
                      >
                        <option value="public">Public School</option>
                        <option value="private">Private School</option>
                        <option value="international">International School</option>
                        <option value="special_needs">Special Needs School</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold">Education Level</Label>
                      <select
                        value={educationLevel}
                        onChange={(e) => setEducationLevel(e.target.value)}
                        className="w-full h-10 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3"
                      >
                        <option value="primary">Primary School (CBC)</option>
                        <option value="secondary">Secondary School (Form 1 - 4)</option>
                        <option value="both">Primary & Secondary (Both)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">MOE Registration Number</Label>
                    <Input
                      type="text"
                      value={moeRegNumber}
                      onChange={(e) => setMoeRegNumber(e.target.value)}
                      placeholder="e.g. MOE/SEC/2019/042"
                      className="h-10 text-xs rounded-xl font-mono"
                      required
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: PRINCIPAL ENDORSEMENT */}
              {step === 3 && (
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200">
                    <strong>Approval Policy Note:</strong> To safeguard school integrity, your registration will remain <code>pending_approval</code> until your Principal clicks the single-use endorsement link.
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Principal / Head Teacher Full Name</Label>
                    <Input
                      type="text"
                      value={principalName}
                      onChange={(e) => setPrincipalName(e.target.value)}
                      placeholder="e.g. Dr. Ezekiel Mutua"
                      className="h-10 text-xs rounded-xl"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Principal Official Email Address</Label>
                    <div className="relative">
                      <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                      <Input
                        type="email"
                        value={principalEmail}
                        onChange={(e) => setPrincipalEmail(e.target.value)}
                        placeholder="e.g. principal@machakoshigh.ac.ke"
                        className="pl-9 h-10 text-xs rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Principal Mobile Phone Number</Label>
                    <div className="relative">
                      <Phone className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                      <Input
                        type="tel"
                        value={principalPhone}
                        onChange={(e) => setPrincipalPhone(e.target.value)}
                        placeholder="e.g. 0722000111"
                        className="pl-9 h-10 text-xs rounded-xl"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Form Navigation Controls */}
              <div className="flex items-center justify-between pt-4">
                {step > 1 ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep((step - 1) as 1 | 2)}
                    className="text-xs gap-1"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </Button>
                ) : <div />}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#071536] hover:bg-[#0a1f4d] text-white text-xs font-bold h-11 px-6 rounded-xl gap-2 shadow-lg"
                >
                  {isSubmitting ? (
                    <span>Submitting...</span>
                  ) : step < 3 ? (
                    <>
                      <span>Continue to Step {step + 1}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <span>Submit for Principal Endorsement</span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </>
                  )}
                </Button>
              </div>

            </form>

          </div>

          <div />
        </div>

      </div>

      {/* FOOTER BAR */}
      <footer className="bg-[#071536] text-slate-300 text-xs px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>© 2026 Amana Book Management System. All rights reserved.</div>
        <div className="flex items-center gap-2 font-medium">
          <span>🇰🇪</span>
          <span>Proudly Built in Kenya</span>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <Link href="/privacy" className="hover:text-amber-400 transition">Privacy Policy</Link>
          <span>|</span>
          <Link href="/terms" className="hover:text-amber-400 transition">Terms of Use</Link>
        </div>
      </footer>

    </div>
  );
}

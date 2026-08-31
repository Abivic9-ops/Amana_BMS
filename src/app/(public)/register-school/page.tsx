"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AmanaLogo } from "@/components/ui/amana-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { KENYAN_COUNTIES } from "@/lib/constants";
import {
  ArrowLeft,
  ArrowRight,
  User,
  Mail,
  Phone,
  Building,
  Lock,
  CheckCircle2,
  BookOpen,
  ShieldCheck,
  BarChart3,
  Sparkles,
} from "lucide-react";

export default function RegisterSchoolPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    if (step < 3) { setStep((step + 1) as 2 | 3); return; }
    setIsSubmitting(true);
    setTimeout(() => { router.push("/approval?status=submitted"); }, 800);
  };

  const steps = [
    { n: 1, title: "Bookstorian Personal Info", sub: "Custodian account & contact details" },
    { n: 2, title: "School & Campus Details", sub: "Location, Ministry reg & level" },
    { n: 3, title: "Principal Approval Gate", sub: "Principal contact for endorsement" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900">

      <div className="flex-1 flex flex-col lg:flex-row items-stretch">

        {/* ── LEFT PANEL ── Vibrant Blue #1E3A8A */}
        <div className="lg:w-[42%] bg-[#1E3A8A] text-white p-8 sm:p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden shrink-0">

          {/* Dot grid */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2232%22 height=%2232%22 viewBox=%220 0 32 32%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Ccircle cx=%2216%22 cy=%2216%22 r=%221%22 fill=%22rgba(255,255,255,0.07)%22/%3E%3C/svg%3E')] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#1D4ED8]/30 to-transparent pointer-events-none" />

          <div className="relative z-10">
            <AmanaLogo variant="light" showTagline={false} />
          </div>

          <div className="relative z-10 my-10 space-y-7">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-semibold text-blue-100">
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" /> Step {step} of 3 — School Registration
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.2]">
                Digitize Your School's<br />
                <span className="text-[#F59E0B]">Bookroom Operations.</span>
              </h2>
              <p className="text-[14px] text-blue-100 leading-relaxed font-medium max-w-sm">
                Join Kenya's leading schools in maintaining 100% book accountability and eliminating lost inventory.
              </p>
            </div>

            {/* Step Progress */}
            <div className="space-y-3 pt-2">
              {steps.map(({ n, title, sub }) => (
                <div key={n} className={`p-3.5 rounded-xl border flex items-center gap-3 transition-all ${
                  step === n ? "bg-white/10 border-[#F59E0B]/60" : step > n ? "bg-white/5 border-white/10 opacity-70" : "bg-white/5 border-white/10 opacity-50"
                }`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0 ${
                    step > n ? "bg-emerald-500 text-white" : step === n ? "bg-[#F59E0B] text-[#1E3A8A]" : "bg-white/10 text-slate-300"
                  }`}>
                    {step > n ? <CheckCircle2 className="w-4 h-4" /> : n}
                  </div>
                  <div>
                    <h4 className={`text-[13px] font-bold ${step === n ? "text-white" : "text-slate-300"}`}>{title}</h4>
                    <p className="text-[11px] text-blue-200 mt-0.5 font-medium">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                { icon: BookOpen, text: "Book Catalog" },
                { icon: ShieldCheck, text: "Secure & Compliant" },
                { icon: BarChart3, text: "Smart Insights" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-[11px] font-semibold text-blue-100">
                  <Icon className="w-3.5 h-3.5 text-[#F59E0B]" strokeWidth={1.5} /> {text}
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 border-t border-white/10 pt-4 flex items-center justify-between text-[11px] text-blue-200 font-mono">
            <span>Powered by Amana BMS</span>
            <span className="text-[#F59E0B]">Secure Onboarding</span>
          </div>
        </div>

        {/* ── RIGHT PANEL ── Form */}
        <div className="lg:w-[58%] bg-white p-8 sm:p-10 lg:p-14 flex flex-col">

          <div className="flex items-center justify-between mb-8">
            <Link href="/login">
              <Button variant="outline" size="sm" className="gap-1.5 rounded-full text-[12px] font-semibold border-slate-200 shadow-sm">
                <ArrowLeft className="w-3.5 h-3.5" /> Already registered? Sign In
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((n) => (
                <div key={n} className={`h-1.5 rounded-full transition-all ${
                  n === step ? "w-8 bg-[#1D4ED8]" : n < step ? "w-4 bg-emerald-500" : "w-4 bg-slate-200"
                }`} />
              ))}
            </div>
          </div>

          <div className="max-w-lg w-full mx-auto space-y-7 my-auto">

            <div>
              <h2 className="text-[28px] font-bold text-slate-900 tracking-tight">
                {step === 1 && "1. Bookstorian Details"}
                {step === 2 && "2. School Information"}
                {step === 3 && "3. Principal Endorsement"}
              </h2>
              <p className="text-[14px] text-slate-500 font-medium mt-1">
                {step === 1 && "Set up your school book custodian account."}
                {step === 2 && "Enter school level, Ministry registration and location."}
                {step === 3 && "An activation email will be sent to your Principal."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* STEP 1 */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <Label className="text-[13px] font-semibold">Bookstorian Full Name</Label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" strokeWidth={1.5} />
                      <Input type="text" value={bookstorianName} onChange={(e) => setBookstorianName(e.target.value)}
                        placeholder="e.g. Grace Wanjiku" className="pl-10 h-11 text-[13px] rounded-xl border-slate-300" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-[13px] font-semibold">National ID / Staff No.</Label>
                      <Input type="text" value={nationalId} onChange={(e) => setNationalId(e.target.value)}
                        placeholder="e.g. 28941042" className="h-11 text-[13px] rounded-xl border-slate-300" required />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-[13px] font-semibold">Mobile Phone</Label>
                      <div className="relative">
                        <Phone className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" strokeWidth={1.5} />
                        <Input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                          placeholder="0712 345 678" className="pl-10 h-11 text-[13px] rounded-xl border-slate-300" required />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-[13px] font-semibold">Email Address</Label>
                    <div className="relative">
                      <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" strokeWidth={1.5} />
                      <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                        placeholder="bookstorian@school.ac.ke" className="pl-10 h-11 text-[13px] rounded-xl border-slate-300" required />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-[13px] font-semibold">Create Password</Label>
                    <div className="relative">
                      <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" strokeWidth={1.5} />
                      <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                        placeholder="At least 8 characters" className="pl-10 h-11 text-[13px] rounded-xl border-slate-300" required />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <Label className="text-[13px] font-semibold">Official School Name</Label>
                    <div className="relative">
                      <Building className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" strokeWidth={1.5} />
                      <Input type="text" value={schoolName} onChange={(e) => setSchoolName(e.target.value)}
                        placeholder="e.g. Machakos High School" className="pl-10 h-11 text-[13px] rounded-xl border-slate-300" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-[13px] font-semibold">County</Label>
                      <select value={county} onChange={(e) => setCounty(e.target.value)}
                        className="w-full h-11 text-[13px] rounded-xl border border-slate-300 bg-white px-3 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]">
                        {KENYAN_COUNTIES.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-[13px] font-semibold">Sub-County</Label>
                      <Input type="text" value={subCounty} onChange={(e) => setSubCounty(e.target.value)}
                        placeholder="e.g. Machakos Central" className="h-11 text-[13px] rounded-xl border-slate-300" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-[13px] font-semibold">School Category</Label>
                      <select value={schoolType} onChange={(e) => setSchoolType(e.target.value)}
                        className="w-full h-11 text-[13px] rounded-xl border border-slate-300 bg-white px-3 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]">
                        <option value="public">Public School</option>
                        <option value="private">Private School</option>
                        <option value="international">International School</option>
                        <option value="special_needs">Special Needs School</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-[13px] font-semibold">Education Level</Label>
                      <select value={educationLevel} onChange={(e) => setEducationLevel(e.target.value)}
                        className="w-full h-11 text-[13px] rounded-xl border border-slate-300 bg-white px-3 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]">
                        <option value="primary">Primary School (CBC)</option>
                        <option value="secondary">Secondary School</option>
                        <option value="both">Primary & Secondary</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-[13px] font-semibold">MOE Registration Number</Label>
                    <Input type="text" value={moeRegNumber} onChange={(e) => setMoeRegNumber(e.target.value)}
                      placeholder="e.g. MOE/SEC/2019/042" className="h-11 text-[13px] rounded-xl border-slate-300 font-mono" required />
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-[13px] text-blue-900 font-medium leading-relaxed">
                    <strong className="text-[#1D4ED8]">Approval Policy:</strong> Your registration stays <code className="bg-blue-100 px-1 rounded text-[12px]">pending_approval</code> until your Principal clicks the secure endorsement link we'll send them.
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-[13px] font-semibold">Principal / Head Teacher Full Name</Label>
                    <Input type="text" value={principalName} onChange={(e) => setPrincipalName(e.target.value)}
                      placeholder="e.g. Dr. Ezekiel Mutua" className="h-11 text-[13px] rounded-xl border-slate-300" required />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-[13px] font-semibold">Principal Official Email</Label>
                    <div className="relative">
                      <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" strokeWidth={1.5} />
                      <Input type="email" value={principalEmail} onChange={(e) => setPrincipalEmail(e.target.value)}
                        placeholder="principal@school.ac.ke" className="pl-10 h-11 text-[13px] rounded-xl border-slate-300" required />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-[13px] font-semibold">Principal Mobile Phone</Label>
                    <div className="relative">
                      <Phone className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" strokeWidth={1.5} />
                      <Input type="tel" value={principalPhone} onChange={(e) => setPrincipalPhone(e.target.value)}
                        placeholder="e.g. 0722 000 111" className="pl-10 h-11 text-[13px] rounded-xl border-slate-300" required />
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between pt-4">
                {step > 1 ? (
                  <Button type="button" variant="outline" onClick={() => setStep((step - 1) as 1 | 2)}
                    className="gap-1.5 text-[13px] font-semibold border-slate-300 rounded-xl h-11">
                    <ArrowLeft className="w-4 h-4" /> Back
                  </Button>
                ) : <div />}

                <Button type="submit" disabled={isSubmitting}
                  className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-[14px] h-11 px-7 rounded-xl gap-2 shadow-md transition-colors">
                  {isSubmitting ? "Submitting..." : step < 3 ? (
                    <>Continue to Step {step + 1} <ArrowRight className="w-4 h-4" /></>
                  ) : (
                    <>Submit for Principal Endorsement <CheckCircle2 className="w-4 h-4 text-emerald-300" /></>
                  )}
                </Button>
              </div>

            </form>
          </div>

          <div />
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#1E3A8A] text-blue-100 text-[12px] px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 font-medium">
        <div className="text-blue-200">© 2026 Amana Book Management System. All rights reserved.</div>
        <div className="flex items-center gap-2 text-white font-bold"><span>🇰🇪</span> Proudly Built in Kenya</div>
        <div className="flex items-center gap-4 text-blue-200">
          <Link href="/privacy" className="hover:text-[#F59E0B] transition-colors">Privacy Policy</Link>
          <span>|</span>
          <Link href="/terms" className="hover:text-[#F59E0B] transition-colors">Terms of Use</Link>
        </div>
      </footer>

    </div>
  );
}

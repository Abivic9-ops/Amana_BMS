"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AmanaLogo } from "@/components/ui/amana-logo";
import { useRoleContext } from "@/context/role-context";
import { USER_ROLES, UserRole } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  QrCode,
  Shield,
  ShieldCheck,
  BookOpen,
  Users,
  BarChart3,
  Camera,
  Upload,
  KeyRound,
  Quote,
  Moon,
  Sun,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { setRole } = useRoleContext();

  const [activeTab, setActiveTab] = useState<"email" | "id" | "qr">("email");
  const [showPassword, setShowPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [pin, setPin] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>("bookstorian");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setRole(selectedRole);
      router.push(USER_ROLES[selectedRole].defaultRoute);
    }, 500);
  };

  return (
    <div className={`min-h-screen w-full flex flex-col lg:flex-row font-sans ${darkMode ? "dark bg-slate-950 text-white" : "bg-slate-50 text-slate-900"}`}>

      {/* LEFT PANEL — 40% Vibrant Blue #1E3A8A with library background */}
      <div className="lg:w-[40%] bg-[#1E3A8A] text-white flex flex-col justify-between relative overflow-hidden p-8 sm:p-10 lg:p-14 shrink-0">

        {/* Bookshelf Background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200&auto=format&fit=crop')`,
            filter: "blur(2px)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E3A8A]/90 via-[#1D4ED8]/95 to-[#1E3A8A] pointer-events-none" />
        
        {/* Dot pattern grid */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2232%22 height=%2232%22 viewBox=%220 0 32 32%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Ccircle cx=%2216%22 cy=%2216%22 r=%221%22 fill=%22rgba(255,255,255,0.06)%22/%3E%3C/svg%3E')] pointer-events-none" />

        {/* Straight vertical border on the right */}
        <div className="hidden lg:block absolute inset-y-0 right-0 w-px bg-white/10 pointer-events-none" />

        {/* Logo */}
        <div className="relative z-10">
          <AmanaLogo variant="light" showTagline={false} />
        </div>

        {/* Center Content */}
        <div className="relative z-10 my-10 space-y-7">

          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.2]">
              Kenya's Smart <br />
              <span className="text-[#F59E0B]">Book Circulation</span><br />
              <span className="text-[#F59E0B]">& Management</span><br />
              for Schools.
            </h2>
            <p className="text-sm text-blue-100 font-medium leading-relaxed max-w-sm">
              Track every book. Every learner. Every shilling.{" "}
              <span className="text-[#F59E0B] font-bold">Zero losses. Total accountability.</span>
            </p>
          </div>

          {/* 2×2 Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            <div className="p-4 rounded-xl bg-white/10 border border-white/10 flex items-start gap-3 hover:border-[#F59E0B]/40 transition-colors">
              <div className="p-2 rounded-lg bg-[#F59E0B]/15 text-[#F59E0B] shrink-0">
                <BookOpen className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-white">Real-Time Circulation</h4>
                <p className="text-[11px] text-blue-200 mt-0.5 leading-tight font-medium">
                  Issue, return and monitor books from any device.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/10 border border-white/10 flex items-start gap-3 hover:border-[#F59E0B]/40 transition-colors">
              <div className="p-2 rounded-lg bg-[#F59E0B]/15 text-[#F59E0B] shrink-0">
                <ShieldCheck className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-white">Automated Fines</h4>
                <p className="text-[11px] text-blue-200 mt-0.5 leading-tight font-medium">
                  Instant fine calculation and Paystack payments.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/10 border border-white/10 flex items-start gap-3 hover:border-[#F59E0B]/40 transition-colors">
              <div className="p-2 rounded-lg bg-[#F59E0B]/15 text-[#F59E0B] shrink-0">
                <Users className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-white">Role-Based Access</h4>
                <p className="text-[11px] text-blue-200 mt-0.5 leading-tight font-medium">
                  Right access for every person in your school.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/10 border border-white/10 flex items-start gap-3 hover:border-[#F59E0B]/40 transition-colors">
              <div className="p-2 rounded-lg bg-[#F59E0B]/15 text-[#F59E0B] shrink-0">
                <BarChart3 className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-white">Insightful Reports</h4>
                <p className="text-[11px] text-blue-200 mt-0.5 leading-tight font-medium">
                  Smarter decisions with usage insights and data.
                </p>
              </div>
            </div>

          </div>

          {/* Quote */}
          <div className="p-4 rounded-xl bg-white/10 border border-white/10 flex items-start gap-3 text-[13px] text-blue-100 font-medium">
            <Quote className="w-5 h-5 text-[#F59E0B] shrink-0 rotate-180" />
            <span>
              "Empowered schools build responsible learners.{" "}
              <span className="text-[#F59E0B] font-bold">That's the Amana promise."</span>
            </span>
          </div>

        </div>

        {/* Left Footer */}
        <div className="relative z-10 border-t border-white/10 pt-4 flex items-center justify-between text-[11px] text-blue-200 font-mono">
          <span>🇰🇪 Built for Kenyan Schools</span>
          <span className="text-[#F59E0B]">v1.0 Production</span>
        </div>

      </div>

      {/* RIGHT PANEL — 60% White form area */}
      <div className="lg:w-[60%] bg-white dark:bg-[#090d16] flex flex-col items-center px-6 sm:px-10 lg:px-16 py-10 transition-colors">

        {/* Top action bar */}
        <div className="w-full max-w-md flex items-center justify-between mb-8">
          <Link href="/">
            <Button variant="outline" size="sm" className="gap-1.5 rounded-full text-[12px] font-semibold border-slate-200 dark:border-slate-800 shadow-sm dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </Button>
          </Link>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 text-[12px] font-semibold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {/* Form area */}
        <div className="w-full max-w-md space-y-6 my-auto">

          {/* Title */}
          <div>
            <h2 className="text-[32px] font-extrabold text-slate-900 dark:text-white tracking-tight">
              Welcome Back<span className="text-[#F59E0B]">!</span>
            </h2>
            <p className="text-[14px] text-slate-500 dark:text-slate-400 font-medium mt-1">
              Sign in to access your Amana account.
            </p>
          </div>

          {/* Notice Banner */}
          <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 flex items-start gap-3 text-[13px] text-blue-800 dark:text-blue-300 font-medium">
            <Shield className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" strokeWidth={1.5} />
            <span>Use your Student / Staff ID, Email, or scan your QR code to securely access your account.</span>
          </div>

          {/* 3-Tab Switcher */}
          <div className="grid grid-cols-3 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-[12px] font-semibold text-slate-500 dark:text-slate-400">
            {(["email", "id", "qr"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === tab
                    ? "bg-white dark:bg-slate-900 text-[#1D4ED8] dark:text-[#F59E0B] font-bold shadow-sm border-b-2 border-[#F59E0B]"
                    : "hover:text-slate-800 dark:hover:text-white"
                }`}
              >
                {tab === "email" && <><Mail className="w-3.5 h-3.5" /> Email</>}
                {tab === "id" && <><User className="w-3.5 h-3.5" /> <span className="truncate">ID Login</span></>}
                {tab === "qr" && <><QrCode className="w-3.5 h-3.5" /> QR Code</>}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">

            {/* Demo Role Selector */}
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-3">
              <span className="text-[12px] font-bold text-amber-800 dark:text-amber-300 whitespace-nowrap">Preview Role:</span>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                className="flex-1 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-semibold text-[12px] px-3 py-1.5 rounded-lg border border-amber-200 dark:border-slate-750 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] shadow-sm"
              >
                <option value="bookstorian">Bookstorian (Library Ops)</option>
                <option value="student">Student (Books & QR)</option>
                <option value="parent">Parent (Pay Fines)</option>
                <option value="school_admin">School Admin (Principal)</option>
                <option value="staff">Staff / Teacher</option>
                <option value="super_admin">Super Admin (Victor)</option>
              </select>
            </div>

            {/* TAB: EMAIL */}
            {activeTab === "email" && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-[13px] font-semibold text-slate-800 dark:text-slate-200">Email Address</Label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" strokeWidth={1.5} />
                    <Input
                      id="email" type="email" value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="pl-10 h-11 text-[13px] rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-medium"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-[13px] font-semibold text-slate-800 dark:text-slate-200">Password</Label>
                    <Link href="/forgot-password" className="text-[12px] font-bold text-blue-600 hover:underline">Forgot password?</Link>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" strokeWidth={1.5} />
                    <Input
                      id="password" type={showPassword ? "text" : "password"} value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="pl-10 pr-11 h-11 text-[13px] rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-medium"
                      required
                    />
                    <button
                      type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: STUDENT / STAFF ID */}
            {activeTab === "id" && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="identifier" className="text-[13px] font-semibold text-slate-800 dark:text-slate-200">Student or Staff ID</Label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" strokeWidth={1.5} />
                    <Input
                      id="identifier" type="text" value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="e.g. STU-MHS-2024-0042"
                      className="pl-10 h-11 text-[13px] rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-medium font-mono"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="pin" className="text-[13px] font-semibold text-slate-800 dark:text-slate-200">4–6 Digit PIN</Label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" strokeWidth={1.5} />
                    <Input
                      id="pin" type="password" maxLength={6} value={pin}
                      onChange={(e) => setPin(e.target.value)}
                      placeholder="Enter PIN"
                      className="pl-10 h-11 text-[13px] rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 tracking-widest font-mono font-medium"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB: QR CODE */}
            {activeTab === "qr" && (
              <div className="p-6 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-center space-y-4 bg-slate-50 dark:bg-slate-900/50">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-600 mx-auto flex items-center justify-center">
                  <Camera className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-slate-900 dark:text-white">Scan your Amana QR Card</h4>
                  <p className="text-[12px] text-slate-500 mt-0.5 font-medium">Hold your ID card to the camera or upload an image.</p>
                </div>
                <div className="flex justify-center gap-2">
                  <Button type="button" size="sm" className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-[12px] gap-1.5 rounded-xl font-semibold">
                    <Camera className="w-3.5 h-3.5" /> Start Camera
                  </Button>
                  <Button type="button" size="sm" variant="outline" className="text-[12px] gap-1.5 rounded-xl border-slate-300 dark:border-slate-700 font-semibold dark:bg-slate-900">
                    <Upload className="w-3.5 h-3.5" /> Upload File
                  </Button>
                </div>
              </div>
            )}

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input id="remember" type="checkbox" defaultChecked
                className="w-4 h-4 rounded border-slate-300 text-[#1D4ED8] accent-[#1D4ED8]" />
              <label htmlFor="remember" className="text-[13px] text-slate-600 dark:text-slate-400 font-medium select-none">
                Remember this device
              </label>
            </div>

            {/* Sign In Button */}
            <Button
              type="submit" disabled={isSubmitting}
              className="w-full h-12 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-[15px] rounded-xl gap-2 shadow-lg transition-colors"
            >
              {isSubmitting ? "Signing In..." : (
                <>Sign In <ArrowRight className="w-4 h-4 text-[#F59E0B]" /></>
              )}
            </Button>

          </form>

          {/* SSO Divider */}
          <div className="relative text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-800" />
            </div>
            <span className="relative bg-white dark:bg-[#090d16] px-3 text-[11px] text-slate-400 font-semibold uppercase transition-colors">or continue with</span>
          </div>

          {/* SSO Buttons */}
          <div className="grid grid-cols-3 gap-2">
            <button type="button"
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 text-[12px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              Google
            </button>
            <button type="button"
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 text-[12px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 23 23">
                <path fill="#f35325" d="M1 1h10v10H1z"/>
                <path fill="#81bc06" d="M12 1h10v10H12z"/>
                <path fill="#05a6f0" d="M1 12h10v10H1z"/>
                <path fill="#ffba08" d="M12 12h10v10H12z"/>
              </svg>
              Microsoft
            </button>
            <button type="button"
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 text-[12px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm transition-colors">
              <ShieldCheck className="w-4 h-4 text-emerald-600" strokeWidth={1.5} />
              School SSO
            </button>
          </div>

          {/* Register link */}
          <div className="text-center text-[13px] text-slate-500 font-medium">
            New to Amana?{" "}
            <Link href="/register-school" className="font-bold text-blue-600 hover:underline">
              Contact your Bookstorian or School Admin
            </Link>
          </div>

        </div>

        <div />
      </div>

    </div>
  );
}

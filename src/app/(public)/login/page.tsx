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
  Moon,
  Sun,
  Camera,
  Upload,
  KeyRound,
  Quote
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { setRole } = useRoleContext();

  const [activeTab, setActiveTab] = useState<"email" | "id" | "qr">("email");
  const [showPassword, setShowPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Form State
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
    /* FULL-BLEED EDGE-TO-EDGE VIEWPORT (NO OUTER CONTAINER OR MARGINS) */
    <div className={`min-h-screen w-full flex flex-col lg:flex-row items-stretch font-sans transition-colors duration-200 ${darkMode ? "dark bg-[#030A1A] text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      
      {/* LEFT PANEL (40% Width): Deep Navy Brand Hero with Straight Vertical Border & Library BG */}
      <div className="lg:w-[40%] bg-[#050E26] text-white p-6 sm:p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-800 shrink-0">
        
        {/* Background Library Image Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050E26]/90 via-[#071536]/95 to-[#0A1B44] pointer-events-none" />

        {/* Top Logo */}
        <div className="relative z-10">
          <AmanaLogo variant="light" />
        </div>

        {/* Center Content & 2x2 Feature Grid */}
        <div className="relative z-10 my-8 space-y-6">
          
          {/* Headline */}
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] font-sans">
              Kenya’s Smart <br />
              <span className="text-[#F5A623]">Book Circulation</span> <br />
              <span className="text-[#F5A623]">& Management</span> <br />
              for Schools.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed pt-1">
              Track every book. Every learner. Every shilling. <br />
              <span className="text-[#F5A623] font-bold">Zero losses. Total accountability.</span>
            </p>
          </div>

          {/* 2x2 Feature Grid Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-start gap-3 hover:border-amber-500/40 transition">
              <div className="p-2 rounded-lg bg-amber-500/15 text-[#F5A623] shrink-0 border border-amber-500/20">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Real-Time Circulation</h4>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-tight">
                  Issue, return and monitor books in real time from any device.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-start gap-3 hover:border-amber-500/40 transition">
              <div className="p-2 rounded-lg bg-amber-500/15 text-[#F5A623] shrink-0 border border-amber-500/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Fair & Automated Fines</h4>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-tight">
                  Instant fine calculation and secure payments via Paystack.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-start gap-3 hover:border-amber-500/40 transition">
              <div className="p-2 rounded-lg bg-amber-500/15 text-[#F5A623] shrink-0 border border-amber-500/20">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Role-Based Access</h4>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-tight">
                  Right access for the right people. Built for schools, trusted by Kenya.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-start gap-3 hover:border-amber-500/40 transition">
              <div className="p-2 rounded-lg bg-amber-500/15 text-[#F5A623] shrink-0 border border-amber-500/20">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Insightful Reports</h4>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-tight">
                  Make smarter decisions with powerful data and usage insights.
                </p>
              </div>
            </div>

          </div>

          {/* Quote Card */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-200 flex items-start gap-3">
            <Quote className="w-5 h-5 text-[#F5A623] shrink-0 rotate-180" />
            <div>
              <span>“ Empowered schools build responsible learners. </span>
              <span className="text-[#F5A623] font-bold">That’s the Amana promise. ”</span>
            </div>
          </div>

        </div>

        {/* Left Footer Badge */}
        <div className="relative z-10 text-xs text-slate-400 border-t border-white/10 pt-4 flex items-center justify-between font-mono">
          <span>🇰🇪 Built for Kenyan Schools</span>
          <span className="text-[#F5A623]">v1.0 Production</span>
        </div>

      </div>


      {/* RIGHT PANEL (60% Larger Width): Full-Bleed Authentication Form */}
      <div className="lg:w-[60%] p-6 sm:p-10 lg:p-14 flex flex-col justify-between items-center bg-white dark:bg-[#030A1A]">
        
        {/* Top Action Bar: Back to Home & Dark Mode Toggle */}
        <div className="w-full flex items-center justify-between mb-6 max-w-md">
          <Link href="/">
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 rounded-full text-xs font-semibold border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </Button>
          </Link>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 text-xs font-semibold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 shadow-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-700" />}
            <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </div>

        {/* Form Container */}
        <div className="w-full max-w-md space-y-6 my-auto">

          {/* Title Header */}
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
              Welcome Back <span className="text-[#F5A623]">!</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Sign in to access your Amana account.
            </p>
          </div>

          {/* Light Blue Notice Banner */}
          <div className="p-3.5 rounded-2xl bg-[#F0F5FF] dark:bg-blue-950/40 border border-[#D0E2FF] dark:border-blue-800/60 flex items-start gap-3 text-xs text-[#0040A8] dark:text-blue-200 shadow-sm">
            <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <span>Use your Student/Staff ID, Email or scan your QR code to securely access your account.</span>
          </div>

          {/* 3-Tab Login Switcher */}
          <div className="grid grid-cols-3 bg-slate-200/80 dark:bg-slate-800/80 p-1 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300">
            <button
              type="button"
              onClick={() => setActiveTab("email")}
              className={`py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                activeTab === "email"
                  ? "bg-white dark:bg-slate-900 text-[#050E26] dark:text-amber-400 shadow-sm font-bold border-b-2 border-[#E6A100]"
                  : "hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("id")}
              className={`py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                activeTab === "id"
                  ? "bg-white dark:bg-slate-900 text-[#050E26] dark:text-amber-400 shadow-sm font-bold border-b-2 border-[#E6A100]"
                  : "hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span className="truncate">Student / Staff ID</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("qr")}
              className={`py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                activeTab === "qr"
                  ? "bg-white dark:bg-slate-900 text-[#050E26] dark:text-amber-400 shadow-sm font-bold border-b-2 border-[#E6A100]"
                  : "hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>QR Code</span>
            </button>
          </div>

          {/* FORM */}
          <form onSubmit={handleLogin} className="space-y-4">

            {/* Demo Target Role Selector for previewing all 6 portals */}
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs">
              <span className="font-bold text-amber-800 dark:text-amber-300">Target Role Preview:</span>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold text-xs px-2.5 py-1 rounded-lg border border-amber-500/50 focus:outline-none shadow-sm"
              >
                <option value="bookstorian">Bookstorian (Library Operations)</option>
                <option value="student">Student (My Books & QR)</option>
                <option value="parent">Parent / Guardian (Pay Fines)</option>
                <option value="school_admin">School Admin (Principal)</option>
                <option value="staff">Staff / Teacher (Classes)</option>
                <option value="super_admin">Super Admin (Victor)</option>
              </select>
            </div>

            {/* TAB 1: EMAIL LOGIN */}
            {activeTab === "email" && (
              <div className="space-y-3.5">
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="pl-9 h-10 text-xs rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      Password
                    </Label>
                    <Link href="/forgot-password" className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline">
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="pl-9 pr-9 h-10 text-xs rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: STUDENT / STAFF ID LOGIN */}
            {activeTab === "id" && (
              <div className="space-y-3.5">
                <div className="space-y-1.5">
                  <Label htmlFor="identifier" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Student or Staff ID
                  </Label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <Input
                      id="identifier"
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="e.g. STU-MHS-2024-0042 or STAFF-MHS-007"
                      className="pl-9 h-10 text-xs rounded-xl font-mono border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="pin" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    4 to 6-Digit PIN
                  </Label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <Input
                      id="pin"
                      type="password"
                      maxLength={6}
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                      placeholder="Enter 4-digit PIN"
                      className="pl-9 h-10 text-xs rounded-xl tracking-widest font-mono border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: QR CODE SCANNER */}
            {activeTab === "qr" && (
              <div className="p-4 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-center space-y-3 bg-slate-50 dark:bg-slate-900/50">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 mx-auto flex items-center justify-center">
                  <Camera className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Scan your Amana QR Card</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Hold your physical ID card up to the camera or upload an image file.</p>
                </div>
                <div className="flex justify-center gap-2 pt-1">
                  <Button type="button" size="sm" className="bg-[#050E26] hover:bg-[#0A1B44] text-white text-xs gap-1.5 rounded-xl">
                    <Camera className="w-3.5 h-3.5" /> Start Camera
                  </Button>
                  <Button type="button" size="sm" variant="outline" className="text-xs gap-1.5 rounded-xl border-slate-300 dark:border-slate-700">
                    <Upload className="w-3.5 h-3.5" /> Upload File
                  </Button>
                </div>
              </div>
            )}

            {/* Remember Me Checkbox */}
            <div className="flex items-center gap-2 pt-1">
              <input
                id="remember"
                type="checkbox"
                defaultChecked
                className="w-4 h-4 text-[#050E26] rounded border-slate-300 focus:ring-amber-500"
              />
              <label htmlFor="remember" className="text-xs text-slate-600 dark:text-slate-400 select-none font-medium">
                Remember this device
              </label>
            </div>

            {/* Primary Sign In Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 bg-[#050E26] hover:bg-[#0A1B44] text-white font-bold text-sm rounded-xl gap-2 shadow-xl transition-all"
            >
              {isSubmitting ? (
                <span>Signing In...</span>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4 text-[#F5A623]" />
                </>
              )}
            </Button>

          </form>

          {/* SSO Divider */}
          <div className="relative text-center my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-800" />
            </div>
            <span className="relative bg-white dark:bg-[#030A1A] px-3 text-[11px] text-slate-400 font-semibold uppercase">
              or continue with
            </span>
          </div>

          {/* Social SSO Buttons */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm transition"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Google</span>
            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm transition"
            >
              <svg className="w-4 h-4" viewBox="0 0 23 23">
                <path fill="#f35325" d="M1 1h10v10H1z"/>
                <path fill="#81bc06" d="M12 1h10v10H12z"/>
                <path fill="#05a6f0" d="M1 12h10v10H1z"/>
                <path fill="#ffba08" d="M12 12h10v10H12z"/>
              </svg>
              <span>Microsoft</span>
            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm transition"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>School SSO</span>
            </button>
          </div>

          {/* Register Link */}
          <div className="text-center text-xs text-slate-500 pt-2 font-medium">
            New to Amana?{" "}
            <Link href="/register-school" className="font-bold text-blue-600 dark:text-blue-400 hover:underline">
              Contact your Bookstorian or School Administrator
            </Link>
          </div>

        </div>

        <div />
      </div>

    </div>
  );
}

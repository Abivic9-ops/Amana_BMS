"use client";

import React from "react";
import { useRoleContext } from "@/context/role-context";
import { USER_ROLES, UserRole } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, User, BookOpen, GraduationCap, Users, Building2 } from "lucide-react";

const ROLE_ICONS: Record<UserRole, React.ReactNode> = {
  super_admin: <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />,
  school_admin: <Building2 className="w-3.5 h-3.5 text-blue-500" />,
  bookstorian: <BookOpen className="w-3.5 h-3.5 text-emerald-500" />,
  staff: <Users className="w-3.5 h-3.5 text-amber-500" />,
  student: <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />,
  parent: <User className="w-3.5 h-3.5 text-purple-500" />,
};

export function RoleSwitcherBanner() {
  const { currentRole, setRole, currentUser } = useRoleContext();

  return (
    <div className="bg-[#1D4ED8] text-white px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2 border-b border-blue-700 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="font-bold text-[#F59E0B] flex items-center gap-1.5">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          ROLE PREVIEW:
        </span>
        <span className="text-blue-100 font-medium">Viewing as</span>
        <Badge variant="outline" className="bg-blue-700/60 text-white border-blue-500/50 gap-1.5 py-0.5 font-semibold">
          {ROLE_ICONS[currentRole]}
          {USER_ROLES[currentRole].label}
        </Badge>
        <span className="text-blue-200 hidden sm:inline">({currentUser.name} — {currentUser.schoolName})</span>
      </div>

      <div className="flex items-center gap-1 overflow-x-auto py-1">
        {(Object.keys(USER_ROLES) as UserRole[]).map((role) => (
          <button
            key={role}
            onClick={() => setRole(role)}
            className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1.5 text-[11px] font-semibold ${
              currentRole === role
                ? "bg-[#F59E0B] text-[#1E3A8A] shadow-sm"
                : "bg-blue-700/50 text-blue-100 hover:bg-blue-600 hover:text-white"
            }`}
          >
            {ROLE_ICONS[role]}
            <span className="whitespace-nowrap">{USER_ROLES[role].label.split(" ")[0]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

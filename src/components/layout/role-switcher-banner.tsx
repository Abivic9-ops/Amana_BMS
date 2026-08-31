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
    <div className="bg-slate-900 text-slate-100 px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 shadow-inner">
      <div className="flex items-center gap-2">
        <span className="font-semibold text-amber-400 flex items-center gap-1">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          ROLE PREVIEW:
        </span>
        <span className="text-slate-300">Viewing as</span>
        <Badge variant="outline" className="bg-slate-800 text-slate-100 border-slate-700 gap-1.5 py-0.5">
          {ROLE_ICONS[currentRole]}
          {USER_ROLES[currentRole].label}
        </Badge>
        <span className="text-slate-400 hidden sm:inline">({currentUser.name} — {currentUser.schoolName})</span>
      </div>

      <div className="flex items-center gap-1 overflow-x-auto py-1">
        {(Object.keys(USER_ROLES) as UserRole[]).map((role) => (
          <button
            key={role}
            onClick={() => setRole(role)}
            className={`px-2 py-1 rounded transition-all flex items-center gap-1.5 ${
              currentRole === role
                ? "bg-amber-500 text-slate-950 font-bold shadow"
                : "bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white"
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

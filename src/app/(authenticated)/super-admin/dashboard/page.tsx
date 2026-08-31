"use client";

import React from "react";
import { AuthenticatedLayout } from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, Building2, Users, DollarSign } from "lucide-react";

export default function SuperAdminDashboardPage() {
  return (
    <AuthenticatedLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-rose-500" />
            Super Admin Platform Command Centre
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            God-view across all schools, users, integrity logs, and platform revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Total Schools
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex items-center justify-between">
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">12</div>
              <Building2 className="w-8 h-8 text-purple-500/30" />
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-emerald-500">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Total Students
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex items-center justify-between">
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">8,450</div>
              <Users className="w-8 h-8 text-emerald-500/30" />
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Books Tracked
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex items-center justify-between">
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">42,100</div>
              <ShieldCheck className="w-8 h-8 text-blue-500/30" />
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-amber-500">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Monthly Revenue (MRR)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex items-center justify-between">
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">KES 180,000</div>
              <DollarSign className="w-8 h-8 text-amber-500/30" />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Super Admin God-View Preview</CardTitle>
            <CardDescription>
              Phase 5 will construct the full multi-school table, cross-platform user directory, QR revocation log, and database integrity diagnostic tools!
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </AuthenticatedLayout>
  );
}

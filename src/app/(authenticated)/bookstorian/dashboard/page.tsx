"use client";

import React from "react";
import { AuthenticatedLayout } from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, BookUp, BookDown, AlertTriangle, DollarSign } from "lucide-react";

export default function BookstorianDashboardPage() {
  return (
    <AuthenticatedLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Bookstorian Operations Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Welcome back! Here is your school's daily circulation status for Machakos High School.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-emerald-500">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Issued Today
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex items-center justify-between">
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">14</div>
              <BookUp className="w-8 h-8 text-emerald-500/30" />
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Returned Today
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex items-center justify-between">
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">9</div>
              <BookDown className="w-8 h-8 text-blue-500/30" />
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-rose-500">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                New Overdue Books
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex items-center justify-between">
              <div className="text-2xl font-bold text-rose-600 dark:text-rose-400">3</div>
              <AlertTriangle className="w-8 h-8 text-rose-500/30" />
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-amber-500">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Fines Collected Today
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex items-center justify-between">
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">KES 1,200</div>
              <DollarSign className="w-8 h-8 text-amber-500/30" />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Phase 1 Foundation Complete</CardTitle>
            <CardDescription>
              Next.js 14+ App Router, Tailwind CSS, shadcn/ui, and Amana Brand Tokens are successfully configured. Ready for Phase 2 Public Pages & Authentication UI!
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </AuthenticatedLayout>
  );
}

"use client";

import React from "react";
import { AuthenticatedLayout } from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function StudentDashboardPage() {
  return (
    <AuthenticatedLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Student Personal Book Portal
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Track your currently issued books, due dates, lifetime book history, and fine balance.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Student Dashboard Preview</CardTitle>
            <CardDescription>
              Phase 4 will construct the complete interactive Student UI with live book status cards, QR code modal, and PDF history export!
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </AuthenticatedLayout>
  );
}

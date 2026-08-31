"use client";

import React from "react";
import { AuthenticatedLayout } from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function StaffDashboardPage() {
  return (
    <AuthenticatedLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Staff / Teacher Class Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Read-focused view for assigned class teachers to monitor learner book status.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Staff Dashboard Preview</CardTitle>
            <CardDescription>
              Phase 5 will build the class student list, active/overdue book status indicators, and Bookstorian dispute flagging tools!
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </AuthenticatedLayout>
  );
}

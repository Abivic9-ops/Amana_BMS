"use client";

import React from "react";
import { AuthenticatedLayout } from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function SchoolAdminDashboardPage() {
  return (
    <AuthenticatedLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            School Administration Governance Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Institutional oversight for Principal, Deputy & BOG Chair.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>School Admin Dashboard Preview</CardTitle>
            <CardDescription>
              Phase 5 will build the governance statistics, term comparison trend charts, Bookstorian audit feed, and fine approval queue!
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </AuthenticatedLayout>
  );
}

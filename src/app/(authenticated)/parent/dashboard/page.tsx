"use client";

import React from "react";
import { AuthenticatedLayout } from "@/components/layout/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function ParentDashboardPage() {
  return (
    <AuthenticatedLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Parent / Guardian Portal
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Monitor your linked children's books, due dates, fine alerts, and direct Paystack settlements.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Parent Dashboard Preview</CardTitle>
            <CardDescription>
              Phase 4 will construct the multi-child selection UI, itemized fine breakdown, and Paystack payment initiation!
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </AuthenticatedLayout>
  );
}

// ==========================================
// DEYAR — Dashboard Layout
// ==========================================

"use client";

import React from "react";
import { useAuth } from "@/hooks/use-auth";
import DashboardNav from "@/components/common/DashboardNav";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { redirect } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <LoadingSpinner className="py-20" />;
  if (!isAuthenticated) redirect("/login");

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardNav />
      <div className="flex-1 p-8">{children}</div>
    </div>
  );
}

// ==========================================
// DEYAR — Navbar Component (Dashboard Sidebar)
// ==========================================

"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const dashboardLinks = [
  { href: "/dashboard", label: "Overview", icon: "📊" },
  { href: "/dashboard/bookings", label: "My Bookings", icon: "📋" },
  { href: "/dashboard/favorites", label: "Favorites", icon: "❤️" },
  { href: "/dashboard/profile", label: "Profile", icon: "👤" },
];

export default function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav className="w-64 bg-white border-r min-h-screen p-4">
      <div className="space-y-1">
        {dashboardLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}>
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

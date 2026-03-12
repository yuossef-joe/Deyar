// ==========================================
// DEYAR — Developer Detail Page
// ==========================================

"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import PropertyGrid from "@/components/property/PropertyGrid";
import { DUMMY_DEVELOPERS, DUMMY_PROPERTIES } from "@/lib/dummy-data";

export default function DeveloperDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const developer = DUMMY_DEVELOPERS.find((d) => d.id === id);
  const devProperties = DUMMY_PROPERTIES.filter((p) => p.developerId === id);

  if (!developer)
    return (
      <div className="text-center py-20">
        <p className="text-mediumGray text-lg">Developer not found</p>
        <Link
          href="/developers"
          className="text-deyar-blue hover:underline mt-4 inline-block">
          ← Back to Developers
        </Link>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Developer Header */}
      <div className="bg-white border rounded-xl p-8 mb-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-softBlue rounded-xl flex items-center justify-center text-deyar-blue text-3xl font-bold flex-shrink-0">
            {developer.name.charAt(0)}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-charcoal">
              {developer.name}
            </h1>
            {developer.nameAr && (
              <p className="text-mediumGray mt-1" dir="rtl">
                {developer.nameAr}
              </p>
            )}
            {developer.website && (
              <a
                href={developer.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-deyar-blue hover:text-deyar-gold text-sm mt-2 inline-block transition-colors">
                {developer.website} ↗
              </a>
            )}
          </div>
        </div>
        {developer.description && (
          <p className="text-mediumGray mt-6 leading-relaxed">
            {developer.description}
          </p>
        )}
        <div className="flex gap-6 mt-6 pt-6 border-t">
          {developer.contactEmail && (
            <p className="text-sm text-mediumGray">
              <span className="font-medium text-charcoal">Email:</span>{" "}
              {developer.contactEmail}
            </p>
          )}
          {developer.contactPhone && (
            <p className="text-sm text-mediumGray">
              <span className="font-medium text-charcoal">Phone:</span>{" "}
              {developer.contactPhone}
            </p>
          )}
        </div>
      </div>

      {/* Developer Properties */}
      <h2 className="text-2xl font-semibold text-charcoal mb-6">
        Projects by {developer.name} ({devProperties.length})
      </h2>
      <PropertyGrid
        properties={devProperties}
        emptyMessage={`No properties listed for ${developer.name} yet`}
      />
    </div>
  );
}

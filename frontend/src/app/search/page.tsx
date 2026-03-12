// ==========================================
// DEYAR — Search Page
// ==========================================

"use client";

import React, { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import PropertyGrid from "@/components/property/PropertyGrid";
import SearchBar from "@/components/search/SearchBar";
import { DUMMY_PROPERTIES } from "@/lib/dummy-data";

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const results = useMemo(() => {
    if (!initialQuery.trim()) return [];
    const q = initialQuery.toLowerCase();
    return DUMMY_PROPERTIES.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.location?.city.toLowerCase().includes(q) ||
        p.location?.district?.toLowerCase().includes(q) ||
        p.developer?.name.toLowerCase().includes(q) ||
        p.propertyType.toLowerCase().includes(q),
    );
  }, [initialQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-charcoal mb-4">
          Search Properties
        </h1>
        <SearchBar className="max-w-2xl" />
      </div>

      {initialQuery && (
        <p className="text-mediumGray mb-6">
          {results.length > 0
            ? `Found ${results.length} properties matching \"${initialQuery}\"`
            : `No properties match \"${initialQuery}\"`}
        </p>
      )}

      {!initialQuery && (
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-softBlue rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-10 h-10 text-deyar-blue"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <p className="text-mediumGray text-lg">
            Search for properties by name, city, district, or developer
          </p>
        </div>
      )}

      {initialQuery && (
        <PropertyGrid
          properties={results}
          emptyMessage="No properties match your search. Try different keywords."
        />
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p>Loading...</p>
        </div>
      }>
      <SearchContent />
    </Suspense>
  );
}

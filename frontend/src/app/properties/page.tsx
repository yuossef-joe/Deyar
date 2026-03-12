// ==========================================
// DEYAR — Properties Listing Page
// ==========================================

"use client";

import React, { useMemo, useState } from "react";
import PropertyGrid from "@/components/property/PropertyGrid";
import { DUMMY_PROPERTIES } from "@/lib/dummy-data";

const PROPERTY_TYPES = [
  { value: "", label: "All Types" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "mixed", label: "Mixed Use" },
];

const CITIES = [
  "",
  "Cairo",
  "Giza",
  "Alexandria",
  "North Coast",
  "New Capital",
  "Ain Sokhna",
];

export default function PropertiesPage() {
  const [typeFilter, setTypeFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const filtered = useMemo(() => {
    let results = [...DUMMY_PROPERTIES];
    if (typeFilter)
      results = results.filter((p) => p.propertyType === typeFilter);
    if (cityFilter)
      results = results.filter((p) => p.location?.city === cityFilter);
    if (sortBy === "price_asc")
      results.sort((a, b) => (a.minPrice || 0) - (b.minPrice || 0));
    if (sortBy === "price_desc")
      results.sort((a, b) => (b.minPrice || 0) - (a.minPrice || 0));
    if (sortBy === "newest")
      results.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    return results;
  }, [typeFilter, cityFilter, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-charcoal">Properties</h1>
        <p className="text-mediumGray mt-1">
          Browse our curated selection of premium properties across Egypt
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-4 mb-8 bg-white border rounded-xl p-4">
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:border-deyar-blue focus:ring-2 focus:ring-deyar-blue/20 outline-none">
          {PROPERTY_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <select
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:border-deyar-blue focus:ring-2 focus:ring-deyar-blue/20 outline-none">
          <option value="">All Cities</option>
          {CITIES.filter(Boolean).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:border-deyar-blue focus:ring-2 focus:ring-deyar-blue/20 outline-none">
          <option value="newest">Newest First</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
        <span className="ml-auto text-sm text-mediumGray">
          {filtered.length} properties found
        </span>
      </div>

      <PropertyGrid properties={filtered} />
    </div>
  );
}

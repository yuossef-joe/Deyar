// ==========================================
// DEYAR — Property Grid Component
// ==========================================

import React from "react";
import PropertyCard from "./PropertyCard";
import { Property } from "@/types";

interface PropertyGridProps {
  properties: Property[];
  locale?: string;
  emptyMessage?: string;
}

export default function PropertyGrid({
  properties,
  locale = "en",
  emptyMessage = "No properties found",
}: PropertyGridProps) {
  if (properties.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 text-lg">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} locale={locale} />
      ))}
    </div>
  );
}

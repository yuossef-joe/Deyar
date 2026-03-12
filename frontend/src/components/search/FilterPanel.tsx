// ==========================================
// DEYAR — Filter Panel Component
// ==========================================

"use client";

import React from "react";
import { useSearchStore } from "@/stores/search-store";
import {
  PROPERTY_TYPES,
  UNIT_TYPES,
  BEDROOM_OPTIONS,
  SORT_OPTIONS,
} from "@/lib/constants";

interface FilterPanelProps {
  locations?: { city: string; districts: string[] }[];
  developers?: { id: string; name: string }[];
}

export default function FilterPanel({
  locations = [],
  developers = [],
}: FilterPanelProps) {
  const { filters, setFilters, resetFilters } = useSearchStore();

  return (
    <div className="bg-white border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg">Filters</h3>
        <button
          onClick={resetFilters}
          className="text-sm text-primary hover:underline">
          Clear All
        </button>
      </div>

      <div className="space-y-6">
        {/* Property Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Property Type
          </label>
          <select
            value={filters.type || ""}
            onChange={(e) =>
              setFilters({
                type:
                  (e.target
                    .value as (typeof PROPERTY_TYPES)[number]["value"]) ||
                  undefined,
              })
            }
            className="w-full border rounded-lg px-3 py-2 text-sm">
            <option value="">All Types</option>
            {PROPERTY_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.labelEn}
              </option>
            ))}
          </select>
        </div>

        {/* Unit Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Unit Type
          </label>
          <select
            value={filters.unitType || ""}
            onChange={(e) =>
              setFilters({
                unitType:
                  (e.target.value as (typeof UNIT_TYPES)[number]["value"]) ||
                  undefined,
              })
            }
            className="w-full border rounded-lg px-3 py-2 text-sm">
            <option value="">All Unit Types</option>
            {UNIT_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.labelEn}
              </option>
            ))}
          </select>
        </div>

        {/* City */}
        {locations.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              City
            </label>
            <select
              value={filters.city || ""}
              onChange={(e) =>
                setFilters({
                  city: e.target.value || undefined,
                  district: undefined,
                })
              }
              className="w-full border rounded-lg px-3 py-2 text-sm">
              <option value="">All Cities</option>
              {locations.map((loc) => (
                <option key={loc.city} value={loc.city}>
                  {loc.city}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price Range (EGP)
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice || ""}
              onChange={(e) =>
                setFilters({ minPrice: Number(e.target.value) || undefined })
              }
              className="w-1/2 border rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice || ""}
              onChange={(e) =>
                setFilters({ maxPrice: Number(e.target.value) || undefined })
              }
              className="w-1/2 border rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>

        {/* Bedrooms */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bedrooms
          </label>
          <div className="flex gap-2 flex-wrap">
            {BEDROOM_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() =>
                  setFilters({
                    bedrooms:
                      filters.bedrooms === opt.value ? undefined : opt.value,
                  })
                }
                className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                  filters.bedrooms === opt.value
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-gray-700 border-gray-300 hover:border-primary"
                }`}>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Area Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Area (sqm)
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.minArea || ""}
              onChange={(e) =>
                setFilters({ minArea: Number(e.target.value) || undefined })
              }
              className="w-1/2 border rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.maxArea || ""}
              onChange={(e) =>
                setFilters({ maxArea: Number(e.target.value) || undefined })
              }
              className="w-1/2 border rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>

        {/* Developer */}
        {developers.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Developer
            </label>
            <select
              value={filters.developer || ""}
              onChange={(e) =>
                setFilters({ developer: e.target.value || undefined })
              }
              className="w-full border rounded-lg px-3 py-2 text-sm">
              <option value="">All Developers</option>
              {developers.map((dev) => (
                <option key={dev.id} value={dev.id}>
                  {dev.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Sort */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sort By
          </label>
          <select
            value={filters.sort || ""}
            onChange={(e) => setFilters({ sort: e.target.value || undefined })}
            className="w-full border rounded-lg px-3 py-2 text-sm">
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.labelEn}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

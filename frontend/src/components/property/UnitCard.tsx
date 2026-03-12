// ==========================================
// DEYAR — Unit Card Component
// ==========================================

import React from "react";
import { Unit } from "@/types";
import { formatCurrency, getAvailabilityColor } from "@/lib/utils";

interface UnitCardProps {
  unit: Unit;
  onBook?: (unit: Unit) => void;
}

export default function UnitCard({ unit, onBook }: UnitCardProps) {
  return (
    <div className="bg-white border rounded-lg p-4 hover:shadow-sm transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-semibold text-gray-900">{unit.unitNumber}</h4>
          <p className="text-sm text-gray-500 capitalize">{unit.unitType}</p>
        </div>
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full ${getAvailabilityColor(unit.availability)}`}>
          {unit.availability}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-4 text-sm">
        {unit.bedrooms !== null && unit.bedrooms !== undefined && (
          <div>
            <p className="text-gray-400">Beds</p>
            <p className="font-medium">{unit.bedrooms}</p>
          </div>
        )}
        {unit.bathrooms !== null && unit.bathrooms !== undefined && (
          <div>
            <p className="text-gray-400">Baths</p>
            <p className="font-medium">{unit.bathrooms}</p>
          </div>
        )}
        {unit.areaSqm && (
          <div>
            <p className="text-gray-400">Area</p>
            <p className="font-medium">{unit.areaSqm} sqm</p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t">
        <p className="text-primary font-bold text-lg">
          {formatCurrency(unit.price, unit.currency)}
        </p>
        {unit.availability === "available" && onBook && (
          <button
            onClick={() => onBook(unit)}
            className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            Book Now
          </button>
        )}
      </div>
    </div>
  );
}

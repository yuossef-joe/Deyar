// ==========================================
// DEYAR — Property Detail Page
// ==========================================

"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import UnitCard from "@/components/property/UnitCard";
import BookingForm from "@/components/booking/BookingForm";
import BookingSuccess from "@/components/booking/BookingSuccess";
import Modal from "@/components/ui/Modal";
import { DUMMY_PROPERTIES, DUMMY_UNITS } from "@/lib/dummy-data";
import { Unit } from "@/types";
import { formatPriceRange } from "@/lib/utils";

export default function PropertyDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const property = DUMMY_PROPERTIES.find((p) => p.slug === slug);
  const units = DUMMY_UNITS.filter((u) => u.propertyId === property?.id);
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  if (!property)
    return (
      <div className="text-center py-20">
        <p className="text-mediumGray text-lg">Property not found</p>
        <Link
          href="/properties"
          className="text-deyar-blue hover:underline mt-4 inline-block">
          ← Back to Properties
        </Link>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Cover Image */}
      <div className="relative h-72 sm:h-96 lg:h-[500px] rounded-xl overflow-hidden mb-8">
        {property.coverImageUrl ? (
          <Image
            src={property.coverImageUrl}
            alt={property.title}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
            No Image Available
          </div>
        )}
        {property.isFeatured && (
          <span className="absolute top-4 left-4 bg-deyar-gold text-white text-sm font-semibold px-4 py-1.5 rounded-lg shadow">
            Featured
          </span>
        )}
      </div>

      {/* Property Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-charcoal">
              {property.title}
            </h1>
            {property.location && (
              <p className="text-mediumGray mt-1 flex items-center gap-1">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                {property.location.district}, {property.location.city}
              </p>
            )}
          </div>

          <div className="flex gap-3 flex-wrap">
            <span className="bg-deyar-blue/10 text-deyar-blue px-3 py-1 rounded-full text-sm capitalize font-medium">
              {property.propertyType}
            </span>
            {property.developer && (
              <span className="bg-lightGray text-mediumGray px-3 py-1 rounded-full text-sm">
                by {property.developer.name}
              </span>
            )}
          </div>

          {property.description && (
            <div>
              <h2 className="text-xl font-semibold text-charcoal mb-3">
                Overview
              </h2>
              <p className="text-mediumGray leading-relaxed">
                {property.description}
              </p>
            </div>
          )}

          {property.amenities && property.amenities.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-charcoal mb-3">
                Amenities
              </h2>
              <div className="flex flex-wrap gap-2">
                {property.amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="bg-softBlue text-deyar-blue px-3 py-1.5 rounded-lg text-sm">
                    {amenity}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Units List */}
          {units.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-charcoal mb-4">
                Available Units (
                {units.filter((u) => u.availability === "available").length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {units.map((unit) => (
                  <UnitCard
                    key={unit.id}
                    unit={unit}
                    onBook={setSelectedUnit}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white border rounded-xl p-6 sticky top-24">
            <p className="text-deyar-blue font-bold text-2xl">
              {formatPriceRange(
                property.minPrice,
                property.maxPrice,
                property.currency,
              )}
            </p>
            <div className="mt-4 space-y-2 text-sm text-mediumGray">
              {property.totalUnits && <p>Total Units: {property.totalUnits}</p>}
              {property.availableUnits !== undefined && (
                <p>Available: {property.availableUnits}</p>
              )}
            </div>
            {property.developer && (
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-mediumGray">Developer</p>
                <Link
                  href={`/developers/${property.developer.id}`}
                  className="text-deyar-blue font-medium hover:text-deyar-gold transition-colors">
                  {property.developer.name}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <Modal
        isOpen={!!selectedUnit && !bookingRef}
        onClose={() => setSelectedUnit(null)}
        title="Book a Unit"
        size="lg">
        {selectedUnit && property && (
          <BookingForm
            unit={selectedUnit}
            property={property}
            onSuccess={(ref) => setBookingRef(ref)}
            onCancel={() => setSelectedUnit(null)}
          />
        )}
      </Modal>

      {/* Booking Success Modal */}
      <Modal
        isOpen={!!bookingRef}
        onClose={() => {
          setBookingRef(null);
          setSelectedUnit(null);
        }}
        size="lg">
        {bookingRef && <BookingSuccess bookingReference={bookingRef} />}
      </Modal>
    </div>
  );
}

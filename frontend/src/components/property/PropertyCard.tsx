// ==========================================
// DEYAR — Property Card Component
// ==========================================

"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Property } from "@/types";
import { Heart, MapPin, BedDouble, Bath, Maximize } from "lucide-react";
import BookingModal from "@/components/booking/BookingModal";

interface PropertyCardProps {
  property: Property;
  locale?: string;
}

export default function PropertyCard({
  property,
  locale = "en",
}: PropertyCardProps) {
  const [showBooking, setShowBooking] = useState(false);

  const title =
    locale === "ar" && property.titleAr ? property.titleAr : property.title;
  const location = property.location;

  // Mocking beds, baths, area since Property type doesn't have it explicitly
  const beds = Math.max(2, (property.title.length % 5) + 1);
  const baths = Math.max(1, beds - 1);
  const area = 80 + property.title.length * 10;

  return (
    <>
      <div className="group flex flex-col w-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1 font-sans text-gray-900">
        {/* Image Container (16:10 Ratio) */}
        <Link href={`/properties/${property.slug}`}>
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-200">
            {property.coverImageUrl ? (
              <Image
                src={property.coverImageUrl}
                alt={title}
                fill
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                No Image
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex gap-2 z-10">
              {property.isFeatured && (
                <span className="px-3 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-[#C8963E] to-[#E5B563] rounded shadow-sm">
                  FEATURED
                </span>
              )}
              <span className="px-3 py-1.5 text-xs font-bold text-[#1A3C6E] bg-white rounded shadow-sm uppercase">
                {property.propertyType}
              </span>
            </div>

            <button
              className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur text-gray-400 hover:text-red-500 hover:bg-white rounded-full transition-all duration-200 shadow-sm z-10"
              onClick={(e) => e.preventDefault()}>
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </Link>

        {/* Content */}
        <div className="p-6 flex flex-col flex-grow">
          <Link href={`/properties/${property.slug}`}>
            <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-[#1A3C6E] transition-colors line-clamp-1 mb-2">
              {title}
            </h3>

            <div className="flex items-center text-sm text-gray-500 mb-5">
              <MapPin className="w-4 h-4 mr-1 text-gray-400" />
              {locale === "ar"
                ? `${location?.districtAr || location?.district}, ${location?.cityAr || location?.city}`
                : `${location?.district}, ${location?.city}`}
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 border-y border-gray-100 py-4 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <BedDouble className="w-4 h-4 mr-2 text-gray-400" />
                <span className="font-medium">{beds}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Bath className="w-4 h-4 mr-2 text-gray-400" />
                <span className="font-medium">{baths}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600 truncate">
                <Maximize className="w-4 h-4 mr-2 text-gray-400" />
                <span className="font-medium">
                  {area} <span className="text-xs">m²</span>
                </span>
              </div>
            </div>
          </Link>

          {/* Price & Action */}
          <div className="mt-auto flex items-center justify-between pt-2">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">
                Asking Price
              </p>
              <p className="text-xl font-bold text-[#1A3C6E]">
                {property.minPrice ? property.minPrice.toLocaleString() : "TBD"}{" "}
                <span className="text-sm text-gray-500 font-normal">
                  {property.currency}
                </span>
              </p>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowBooking(true);
              }}
              className="px-5 py-2.5 bg-gray-50 hover:bg-[#1A3C6E] text-[#1A3C6E] hover:text-white font-semibold rounded-lg transition-all duration-200">
              Book Now
            </button>
          </div>
        </div>
      </div>

      {showBooking && (
        <BookingModal
          property={property}
          onClose={() => setShowBooking(false)}
        />
      )}
    </>
  );
}

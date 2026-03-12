// ==========================================
// DEYAR — Booking Success Component
// ==========================================

import React from "react";
import Link from "next/link";

interface BookingSuccessProps {
  bookingReference: string;
}

export default function BookingSuccess({
  bookingReference,
}: BookingSuccessProps) {
  return (
    <div className="text-center py-12 max-w-md mx-auto">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg
          className="w-8 h-8 text-green-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Booking Confirmed!
      </h2>
      <p className="text-gray-500 mb-4">
        Your booking has been submitted successfully. Our team will contact you
        shortly.
      </p>
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <p className="text-sm text-gray-500">Booking Reference</p>
        <p className="text-xl font-mono font-bold text-primary">
          {bookingReference}
        </p>
      </div>
      <div className="flex gap-3 justify-center">
        <Link
          href="/dashboard/bookings"
          className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90">
          View My Bookings
        </Link>
        <Link
          href="/properties"
          className="border px-6 py-2 rounded-lg hover:bg-gray-50">
          Browse More
        </Link>
      </div>
    </div>
  );
}

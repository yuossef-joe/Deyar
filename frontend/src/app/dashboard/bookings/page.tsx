// ==========================================
// DEYAR — My Bookings Page
// ==========================================

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { bookingsApi } from "@/lib/api";
import { Booking } from "@/types";
import { formatDate, formatCurrency, getBookingStatusColor } from "@/lib/utils";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bookingsApi
      .list()
      .then((res) => setBookings(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner className="py-12" />;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

      {bookings.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-400 mb-4">
            You haven&apos;t made any bookings yet
          </p>
          <Link
            href="/properties"
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90">
            Browse Properties
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="bg-white border rounded-xl p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono font-bold text-primary">
                    {booking.bookingReference}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {formatDate(booking.createdAt)}
                  </p>
                </div>
                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full ${getBookingStatusColor(booking.status)}`}>
                  {booking.status}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-gray-400">Property</p>
                  <p className="font-medium">
                    {booking.property?.title || "—"}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400">Unit</p>
                  <p className="font-medium">
                    {booking.unit?.unitNumber || "—"}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400">Price</p>
                  <p className="font-medium">
                    {booking.unit ? formatCurrency(booking.unit.price) : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400">Contact</p>
                  <p className="font-medium">{booking.customerPhone}</p>
                </div>
              </div>
              {booking.status === "pending" && (
                <div className="mt-4 pt-4 border-t">
                  <button
                    onClick={async () => {
                      if (
                        confirm("Are you sure you want to cancel this booking?")
                      ) {
                        await bookingsApi.cancel(booking.id);
                        setBookings((prev) =>
                          prev.map((b) =>
                            b.id === booking.id
                              ? { ...b, status: "cancelled" }
                              : b,
                          ),
                        );
                      }
                    }}
                    className="text-red-600 text-sm hover:underline">
                    Cancel Booking
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ==========================================
// DEYAR — Dashboard Overview Page
// ==========================================

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { bookingsApi, favoritesApi } from "@/lib/api";
import { Booking, Favorite } from "@/types";
import { formatDate, getBookingStatusColor } from "@/lib/utils";

export default function DashboardPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  useEffect(() => {
    bookingsApi
      .list()
      .then((res) => setBookings(res.data.data.slice(0, 5)))
      .catch(console.error);
    favoritesApi
      .list()
      .then((res) => setFavorites(res.data.data.slice(0, 5)))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Welcome, {user?.firstName}!</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl border p-6">
          <p className="text-sm text-gray-500">Total Bookings</p>
          <p className="text-3xl font-bold mt-1">{bookings.length}</p>
        </div>
        <div className="bg-white rounded-xl border p-6">
          <p className="text-sm text-gray-500">Saved Properties</p>
          <p className="text-3xl font-bold mt-1">{favorites.length}</p>
        </div>
        <div className="bg-white rounded-xl border p-6">
          <p className="text-sm text-gray-500">Account Status</p>
          <p className="text-lg font-semibold mt-1 text-green-600 capitalize">
            {user?.status}
          </p>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-xl border p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Recent Bookings</h2>
          <Link
            href="/dashboard/bookings"
            className="text-primary text-sm hover:underline">
            View All
          </Link>
        </div>
        {bookings.length === 0 ? (
          <p className="text-gray-400 py-4">No bookings yet</p>
        ) : (
          <div className="space-y-3">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="flex items-center justify-between py-3 border-b last:border-b-0">
                <div>
                  <p className="font-medium">{booking.bookingReference}</p>
                  <p className="text-sm text-gray-500">
                    {formatDate(booking.createdAt)}
                  </p>
                </div>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${getBookingStatusColor(booking.status)}`}>
                  {booking.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

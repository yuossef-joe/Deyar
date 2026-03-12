// ==========================================
// DEYAR — Favorites Page
// ==========================================

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import PropertyGrid from "@/components/property/PropertyGrid";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { favoritesApi } from "@/lib/api";
import { Property } from "@/types";

export default function FavoritesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    favoritesApi
      .list()
      .then((res) =>
        setProperties(
          res.data.data
            .map((f: { property?: Property }) => f.property)
            .filter((p): p is Property => !!p),
        ),
      )
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner className="py-12" />;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Saved Properties</h1>
      {properties.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-400 mb-4">
            You haven&apos;t saved any properties yet
          </p>
          <Link
            href="/properties"
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90">
            Browse Properties
          </Link>
        </div>
      ) : (
        <PropertyGrid properties={properties} />
      )}
    </div>
  );
}

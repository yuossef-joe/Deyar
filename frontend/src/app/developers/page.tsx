// ==========================================
// DEYAR — Developers Page
// ==========================================

import React from "react";
import Link from "next/link";
import { DUMMY_DEVELOPERS, DUMMY_PROPERTIES } from "@/lib/dummy-data";

export default function DevelopersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-charcoal">Developers</h1>
        <p className="text-mediumGray mt-1">
          Browse Egypt&apos;s most trusted real estate developers
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {DUMMY_DEVELOPERS.map((dev) => {
          const devProperties = DUMMY_PROPERTIES.filter(
            (p) => p.developerId === dev.id,
          );
          return (
            <Link key={dev.id} href={`/developers/${dev.id}`} className="group">
              <div className="bg-white border rounded-xl p-6 hover:shadow-lg hover:border-deyar-blue/20 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-softBlue rounded-xl flex-shrink-0 flex items-center justify-center text-deyar-blue text-2xl font-bold group-hover:bg-deyar-blue group-hover:text-white transition-colors">
                    {dev.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-charcoal group-hover:text-deyar-blue transition-colors">
                      {dev.name}
                    </h3>
                    <p className="text-sm text-mediumGray">
                      {devProperties.length} project
                      {devProperties.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
                {dev.description && (
                  <p className="text-sm text-mediumGray line-clamp-2 mb-4">
                    {dev.description}
                  </p>
                )}
                <div className="flex items-center justify-between pt-4 border-t">
                  {dev.website && (
                    <span className="text-xs text-mediumGray truncate">
                      {dev.website.replace("https://", "")}
                    </span>
                  )}
                  <span className="text-deyar-blue text-sm font-medium group-hover:text-deyar-gold transition-colors">
                    View Projects →
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

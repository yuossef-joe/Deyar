// ==========================================
// DEYAR — Home Page
// ==========================================

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ChevronDown, ArrowRight } from "lucide-react";
import PropertyCard from "@/components/property/PropertyCard";
import {
  DUMMY_PROPERTIES,
  DUMMY_DEVELOPERS,
  EGYPT_CITIES,
} from "@/lib/dummy-data";

const featuredProperties = DUMMY_PROPERTIES.filter((p) => p.isFeatured);

export default function HomePage() {
  return (
    <div className="font-sans text-gray-900 bg-gray-50">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center bg-gray-900">
        {/* Background Image & Gradient Overlay */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1920')",
          }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#1A3C6E]/80 to-[#1A3C6E]/95" />

        {/* Content */}
        <div className="relative z-20 w-full max-w-7xl px-4 flex flex-col items-center space-y-8">
          <div className="text-center space-y-4 max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Building Real Value, <br /> Finding Your Dream Space.
            </h1>
            <p className="text-lg md:text-xl text-blue-100/90 max-w-2xl mx-auto">
              Discover verified residential and commercial properties across
              Egypt from top developers.
            </p>
          </div>

          {/* Search Bar - Interactive */}
          <form
            action="/search"
            className="w-full max-w-4xl bg-white rounded-xl shadow-2xl p-2 flex flex-col md:flex-row items-center gap-2 transform translate-y-4">
            <div className="flex items-center w-full px-4 py-3 border-b md:border-b-0 md:border-r border-gray-200">
              <Search className="w-5 h-5 text-gray-400 mr-3" />
              <input
                name="q"
                type="text"
                placeholder="City, neighborhood, or keyword..."
                className="w-full outline-none text-gray-900 placeholder-gray-500 bg-transparent text-lg"
              />
            </div>

            <div className="flex w-full md:w-auto gap-2 p-2">
              <button
                type="button"
                className="flex items-center justify-between w-full md:w-40 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-200">
                Property Type{" "}
                <ChevronDown className="w-4 h-4 ml-2 text-gray-400" />
              </button>
              <button
                type="button"
                className="flex items-center justify-between w-full md:w-36 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-200">
                Price Range{" "}
                <ChevronDown className="w-4 h-4 ml-2 text-gray-400" />
              </button>
            </div>

            <button
              type="submit"
              className="w-full md:w-auto px-8 py-4 bg-[#C8963E] text-white font-bold rounded-lg hover:bg-[#b58535] transition-colors shadow-md hover:shadow-lg focus:ring-4 focus:ring-[#C8963E]/30">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-[#1A3C6E] mb-2">
              Featured Properties
            </h2>
            <p className="text-gray-500 text-lg">
              Handpicked units verified by the DEYAR team.
            </p>
          </div>
          <Link
            href="/properties"
            className="hidden sm:flex items-center text-[#1A3C6E] font-medium hover:underline">
            View all properties <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* Explore by City */}
      <section className="py-16 bg-lightGray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
              Explore by City
            </h2>
            <p className="text-mediumGray mt-2">
              Find the perfect location across Egypt
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {EGYPT_CITIES.map((city) => (
              <Link
                key={city.name}
                href={`/properties?city=${city.name}`}
                className="group relative overflow-hidden rounded-xl aspect-[3/4] shadow-md hover:shadow-lg transition-all duration-300">
                <Image
                  src={city.image}
                  alt={city.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-semibold text-lg">{city.name}</h3>
                  <p className="text-sm text-white/80">
                    {city.propertyCount} properties
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Top Developers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
                Top Developers
              </h2>
              <p className="text-mediumGray mt-1">
                Trusted partners building Egypt&apos;s future
              </p>
            </div>
            <Link
              href="/developers"
              className="text-deyar-blue hover:text-deyar-gold transition-colors font-medium text-sm">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {DUMMY_DEVELOPERS.map((dev) => (
              <Link
                key={dev.id}
                href={`/developers/${dev.id}`}
                className="group">
                <div className="bg-white border rounded-xl p-5 hover:shadow-md hover:border-deyar-blue/20 transition-all text-center">
                  <div className="w-16 h-16 bg-softBlue rounded-xl mx-auto mb-3 flex items-center justify-center text-deyar-blue text-2xl font-bold group-hover:bg-deyar-blue group-hover:text-white transition-colors">
                    {dev.name.charAt(0)}
                  </div>
                  <h3 className="font-semibold text-sm text-charcoal group-hover:text-deyar-blue transition-colors line-clamp-1">
                    {dev.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why DEYAR */}
      <section className="py-20 bg-lightGray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-3">
            Why DEYAR?
          </h2>
          <p className="text-mediumGray mb-12 max-w-xl mx-auto">
            Everything you need to find and book your next property in Egypt
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-deyar-blue/10 rounded-xl mx-auto mb-4 flex items-center justify-center">
                <svg
                  className="w-7 h-7 text-deyar-blue"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-charcoal">
                Premium Properties
              </h3>
              <p className="text-mediumGray text-sm">
                Curated selection of the finest real estate from top Egyptian
                developers across all major cities
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-deyar-gold/10 rounded-xl mx-auto mb-4 flex items-center justify-center">
                <svg
                  className="w-7 h-7 text-deyar-gold"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-charcoal">
                Trusted Partners
              </h3>
              <p className="text-mediumGray text-sm">
                Work with verified developers like Palm Hills, SODIC, Emaar
                Misr, and more leading companies
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-status-success/10 rounded-xl mx-auto mb-4 flex items-center justify-center">
                <svg
                  className="w-7 h-7 text-status-success"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-charcoal">
                Easy Booking
              </h3>
              <p className="text-mediumGray text-sm">
                Simple, transparent booking process from search to confirmation
                — completely free for buyers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#1A3C6E] to-[#2A5298] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Ready to Find Your Dream Home?
          </h2>
          <p className="text-white/80 mb-8 max-w-lg mx-auto">
            Join thousands of Egyptians who have found their perfect property
            through DEYAR.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/properties"
              className="bg-deyar-gold text-white px-8 py-3 rounded-lg font-medium hover:bg-deyar-gold/90 transition-colors shadow-lg">
              Browse Properties
            </Link>
            <Link
              href="/register"
              className="bg-white/10 text-white border border-white/30 px-8 py-3 rounded-lg font-medium hover:bg-white/20 transition-colors">
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

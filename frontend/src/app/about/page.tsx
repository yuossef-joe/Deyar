// DEYAR — About Page
import React from "react";

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1A3C6E] to-[#2A5298] text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">About DEYAR</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Building Real Value — Egypt&apos;s Premier Real Estate Brokerage
            Platform
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Mission */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-charcoal mb-4">Our Mission</h2>
          <p className="text-mediumGray text-lg leading-relaxed">
            DEYAR is Egypt&apos;s premier real estate brokerage platform,
            connecting property seekers with the finest developments across the
            country. We make it simple, transparent, and trustworthy to
            discover, compare, and book premium properties — from New Cairo to
            the North Coast.
          </p>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-softBlue rounded-xl p-6">
            <h3 className="font-semibold text-lg text-deyar-blue mb-2">
              Transparency
            </h3>
            <p className="text-mediumGray text-sm">
              Clear pricing, verified listings, and honest information so you
              can make confident decisions about your property investment.
            </p>
          </div>
          <div className="bg-softBlue rounded-xl p-6">
            <h3 className="font-semibold text-lg text-deyar-blue mb-2">
              Quality
            </h3>
            <p className="text-mediumGray text-sm">
              We only partner with Egypt&apos;s most reputable developers — Palm
              Hills, SODIC, Emaar Misr, Ora, Mountain View, and Hassan Allam
              Properties.
            </p>
          </div>
          <div className="bg-softBlue rounded-xl p-6">
            <h3 className="font-semibold text-lg text-deyar-blue mb-2">
              Simplicity
            </h3>
            <p className="text-mediumGray text-sm">
              Book a property in minutes with our streamlined process. No hidden
              fees, no complicated paperwork — just real value.
            </p>
          </div>
          <div className="bg-softBlue rounded-xl p-6">
            <h3 className="font-semibold text-lg text-deyar-blue mb-2">
              Coverage
            </h3>
            <p className="text-mediumGray text-sm">
              From Cairo and Giza to Alexandria, North Coast, Ain Sokhna, and
              the New Administrative Capital — we cover all of Egypt&apos;s key
              real estate markets.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-lightGray rounded-xl p-8">
          <div className="text-center">
            <p className="text-3xl font-bold text-deyar-blue">500+</p>
            <p className="text-sm text-mediumGray mt-1">Properties Listed</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-deyar-blue">6</p>
            <p className="text-sm text-mediumGray mt-1">Top Developers</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-deyar-blue">6</p>
            <p className="text-sm text-mediumGray mt-1">Cities Covered</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-deyar-blue">1,200+</p>
            <p className="text-sm text-mediumGray mt-1">Happy Customers</p>
          </div>
        </div>
      </div>
    </div>
  );
}

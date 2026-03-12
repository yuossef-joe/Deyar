// DEYAR — FAQ Page
import React from "react";
import { EGYPT_FAQS } from "@/lib/dummy-data";

export default function FAQPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-[#1A3C6E] to-[#2A5298] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-3">
            Frequently Asked Questions
          </h1>
          <p className="text-white/80">
            Everything you need to know about DEYAR
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-6">
          {EGYPT_FAQS.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border p-6 hover:shadow-sm transition-shadow">
              <h3 className="font-semibold text-lg text-charcoal mb-2">
                {faq.q}
              </h3>
              <p className="text-mediumGray leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

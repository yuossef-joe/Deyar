// ==========================================
// DEYAR — Footer Component
// ==========================================

import React from "react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-deyar-blue text-gray-200 font-en">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-deyar-gold">DEYAR</h3>
            <p className="text-sm text-gray-300">
              Building Real Value — Egypt&apos;s Premier Real Estate Brokerage
              Platform
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/properties"
                  className="hover:text-deyar-gold transition-colors">
                  Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/developers"
                  className="hover:text-deyar-gold transition-colors">
                  Developers
                </Link>
              </li>
              <li>
                <Link
                  href="/search"
                  className="hover:text-deyar-gold transition-colors">
                  Search
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="hover:text-deyar-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-deyar-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="hover:text-deyar-gold transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/terms"
                  className="hover:text-deyar-gold transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-deyar-gold transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-gray-400">
          © {currentYear} DEYAR. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

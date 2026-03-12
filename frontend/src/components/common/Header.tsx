// ==========================================
// DEYAR — Header Component
// ==========================================

"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/hooks/use-auth";
import { User, Globe, Menu, X } from "lucide-react";

export default function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex-shrink-0 flex items-center cursor-pointer">
            <Image
              src="/logo.png"
              alt="DEYAR"
              width={150}
              height={145}
              className=" w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-primary transition-colors">
              Home
            </Link>
            <Link
              href="/properties"
              className="text-gray-700 hover:text-primary transition-colors">
              Properties
            </Link>
            <Link
              href="/developers"
              className="text-gray-700 hover:text-primary transition-colors">
              Developers
            </Link>
            <Link
              href="/search"
              className="text-gray-700 hover:text-primary transition-colors">
              Search
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-primary transition-colors">
              About
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="flex items-center text-gray-600 hover:text-primary transition-colors text-sm font-medium">
              <Globe className="h-5 w-5 mr-1" />
              <span>EN / AR</span>
            </button>
            <div className="w-px h-6 bg-gray-200" />

            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link
                  href="/dashboard"
                  className="text-gray-700 hover:text-primary transition-colors font-medium">
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="text-gray-500 hover:text-gray-700 transition-colors font-medium">
                  Logout
                </button>
                <div className="w-8 h-8 rounded-full bg-[#1A3C6E] text-white flex items-center justify-center text-sm font-medium">
                  {user?.firstName?.charAt(0)}
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center space-x-2 bg-[#1A3C6E] text-white px-5 py-2.5 rounded-lg hover:bg-[#15305B] transition-colors font-medium">
                <User className="h-5 w-5" />
                <span>Sign In</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu">
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-3">
              <Link
                href="/properties"
                className="text-gray-700 hover:text-primary">
                Properties
              </Link>
              <Link
                href="/developers"
                className="text-gray-700 hover:text-primary">
                Developers
              </Link>
              <Link href="/search" className="text-gray-700 hover:text-primary">
                Search
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-primary">
                About
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-primary">
                Contact
              </Link>
              <hr />
              {isAuthenticated ? (
                <>
                  <Link
                    href="/dashboard"
                    className="text-gray-700 hover:text-primary">
                    Dashboard
                  </Link>
                  <button
                    onClick={logout}
                    className="text-left text-gray-500 hover:text-gray-700">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-gray-700 hover:text-primary">
                    Login
                  </Link>
                  <Link href="/register" className="text-primary font-medium">
                    Register
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

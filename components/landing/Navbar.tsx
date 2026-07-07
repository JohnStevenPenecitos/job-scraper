"use client";

import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <span className="text-xl font-bold text-white">JobFlow</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-8">
            <a href="#features" className="text-sm text-zinc-300 hover:text-white transition-colors">
              Features
            </a>
            <a href="#testimonials" className="text-sm text-zinc-300 hover:text-white transition-colors">
              Testimonials
            </a>
            <a href="#pricing" className="text-sm text-zinc-300 hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#about" className="text-sm text-zinc-300 hover:text-white transition-colors">
              About
            </a>
          </div>

          <div className="hidden md:flex md:items-center md:gap-4">
            <a href="#" className="text-sm text-zinc-300 hover:text-white transition-colors">
              Sign In
            </a>
            <a
              href="#"
              className="rounded-full bg-white px-4 py-2 text-sm font-medium text-zinc-950 hover:bg-zinc-200 transition-colors"
            >
              Get Started
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-zinc-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-zinc-800 py-4">
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-sm text-zinc-300 hover:text-white transition-colors">
                Features
              </a>
              <a href="#testimonials" className="text-sm text-zinc-300 hover:text-white transition-colors">
                Testimonials
              </a>
              <a href="#pricing" className="text-sm text-zinc-300 hover:text-white transition-colors">
                Pricing
              </a>
              <a href="#about" className="text-sm text-zinc-300 hover:text-white transition-colors">
                About
              </a>
              <div className="flex flex-col gap-2 pt-4 border-t border-zinc-800">
                <a href="#" className="text-sm text-zinc-300 hover:text-white transition-colors">
                  Sign In
                </a>
                <a
                  href="#"
                  className="rounded-full bg-white px-4 py-2 text-sm font-medium text-zinc-950 hover:bg-zinc-200 transition-colors text-center"
                >
                  Get Started
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
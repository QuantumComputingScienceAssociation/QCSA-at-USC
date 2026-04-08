
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function MainWebsiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-gradient-to-b from-[#8B0000] to-[#990000] py-4 px-4 sm:px-6 lg:px-8 shadow-sm" style={{ borderBottom: '3px solid #FFCC00' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          
          {/* Left side - QCSA Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <div className="w-32 h-20 flex items-center justify-center">
                <Image
                  src= {'/images/QCSA-USC_LOGO.png'}
                  alt="QCSA Logo"
                  width={128}
                  height={40}
                  className="object-contain"
                  onError={(e) => { e.currentTarget.src = '/images/placeholder-logo.jpg'; }}
                />
              </div>
            </Link>
          </div>

          {/* Center/Right - Navigation */}
          <nav className="hidden md:flex items-center space-x-8 font-kantumruy text-2xl">
            <Link 
              href="/events" 
              className="text-[#000000] hover:text-white font-kantumruy font-bold text-2xl transition-colors duration-200"
            >
              Events
            </Link>
            <Link 
              href="/about" 
              className="text-[#000000] hover:text-white font-kantumruy font-bold text-2xl transition-colors duration-200"
            >
              About
            </Link>
            <Link 
              href="/resources" 
              className="text-[#000000] hover:text-white font-kantumruy font-bold text-2xl transition-colors duration-200"
            >
              Resources
            </Link>
            <Link 
              href="/join-us" 
              className="bg-[#000000] text-white px-6 py-2 rounded-md font-kantumruy text-2xl hover:bg-[#FF1A1A] transition-all duration-200 font-bold"
              style={{ boxShadow: '0 0 14px 4px rgba(204,0,0,0.85), 0 0 28px 8px rgba(153,0,0,0.55), 0 0 50px 14px rgba(153,0,0,0.25)' }}
            >
              Join us
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={toggleMobileMenu}
              className="text-[#FFCC00] hover:text-white transition-colors p-2"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                // X icon when menu is open
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // Hamburger icon when menu is closed
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Dropdown */}
        <nav className={`md:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen 
            ? 'max-h-96 opacity-100 mt-4 pb-4' 
            : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className="border-t border-[#FFCC00]/60 pt-4">
            <div className="flex flex-col space-y-3 ">
              <Link 
                href="/events" 
                className="text-[#FFCC00] hover:text-white font-kantumruy font-bold text-2xl transition-colors duration-200 py-2 px-2 hover:bg-white/10 rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Events
              </Link>
              <Link 
                href="/about" 
                className="text-[#FFCC00] hover:text-white font-kantumruy font-bold text-2xl transition-colors duration-200 py-2 px-2 hover:bg-white/10 rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                href="/resources" 
                className="text-[#FFCC00] hover:text-white font-kantumruy font-bold text-2xl transition-colors duration-200 py-2 px-2 hover:bg-white/10 rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Resources
              </Link>
              <Link 
                href="/join-us" 
                className="bg-[#CC0000] text-white px-6 py-3 rounded-md font-kantumruy font-bold text-2xl hover:bg-[#FF1A1A] transition-all duration-200 inline-block text-center mt-2"
                style={{ boxShadow: '0 0 14px 4px rgba(204,0,0,0.85), 0 0 28px 8px rgba(153,0,0,0.55)' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Join us
              </Link>
            </div>
          </div>
        </nav>

      </div>
    </header>
  );
}
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Map } from "lucide-react";
import FloatingButtons from "./WhatsApp";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Career Paths", href: "/career-paths" },
  { name: "About Us", href: "/about-us" },
  { name: "Contact", href: "/contact-us" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
   
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Map size={22} />
          </div>

          <div className="leading-tight">
            <h2 className="text-xl font-bold text-gray-900">
              EdNexa
            </h2>
            <p className="hidden text-[10px] font-medium tracking-wide text-gray-500 sm:block">
              FIND YOUR RIGHT CAREER
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-blue-600"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          

          <Link
            href="/contact-us"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 cursor-pointer"
          >
            Book Now
          </Link>
          <Link
            href="/login"
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-blue-500 shadow-sm transition hover:bg-blue-700 hover:text-white cursor-pointer border border-blue-600"
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 transition hover:bg-gray-100 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-gray-100 bg-white lg:hidden">
          <nav className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
              >
                {link.name}
              </Link>
            ))}

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
              <Link
                href="/contact-us"
                onClick={() => setIsOpen(false)}
                className="rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Book Now
              </Link>
               <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Login
              </Link>

             
            </div>
          </nav>
        </div>
      )}
    </header>
      <FloatingButtons/>
     </>
  );
}
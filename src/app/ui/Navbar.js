"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowRightCircle } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu when window is resized above md breakpoint
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav
      className={`absolute w-full top-8 z-50 transition-all ${
        scrolled ? "shadow-lg" : ""
      }`}
    >
      <div
        className={`max-w-6xl mx-auto px-4 py-3 rounded-lg ${
          scrolled
            ? "bg-white/80 backdrop-blur-md text-gray-900"
            : "nav-glass text-white"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo + Text */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center">
              <Image
                src="/images/logo.png"
                alt="Logo"
                width={50}
                height={50}
                className="rounded-full"
              />
            </div>
            <div className="hidden sm:block">
              <div className="font-semibold">
                California Tax & Accounting Cafe LLC
              </div>
              <div className="text-sm opacity-80">
                Tax • Payroll • Accounting • Bookkeeping
              </div>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6 font-medium">
            <Link href="/">Home</Link>
            <Link href="/home/about">About</Link>
            <Link href="/home/services">Services</Link>
            <Link href="/home/contact">Contact</Link>
          </div>

          {/* Button + Mobile Menu Toggle */}
          <div className="flex items-center space-x-3">
            <a
              href="tel:+1 (310) 218-8136"
              className="hidden sm:inline-flex items-center space-x-2 bg-[#FFEE93] hover:bg-[#FFE066] text-gray-900 px-4 py-2 rounded-full font-semibold transition-colors duration-300 shadow-md"
            >
              <span>Get In Touch</span>
              <ArrowRightCircle size={20} className="text-gray-800" />
            </a>
            <button
              className="md:hidden p-2 rounded-md bg-white/10 text-white"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className={`md:hidden mt-4 flex flex-col space-y-3 font-medium rounded-lg p-4 ${
                scrolled
                  ? "bg-white/90 text-gray-900"
                  : "bg-black/70 text-white"
              }`}
            >
              <Link href="/" onClick={() => setMenuOpen(false)}>
                Home
              </Link>
              <Link href="/home/about" onClick={() => setMenuOpen(false)}>
                About
              </Link>
              <Link href="/home/services" onClick={() => setMenuOpen(false)}>
                Services
              </Link>
              <Link href="/home/contact" onClick={() => setMenuOpen(false)}>
                Contact
              </Link>
              <a
                href="tel:+1 (310) 218-8136"
                className="inline-flex items-center space-x-2 bg-[#FFEE93] hover:bg-[#FFE066] text-gray-900 px-4 py-2 rounded-full font-semibold transition-colors duration-300 shadow-md justify-center"
                onClick={() => setMenuOpen(false)}
              >
                <span>Get In Touch</span>
                <ArrowRightCircle size={20} className="text-gray-800" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

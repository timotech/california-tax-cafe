"use client";

import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0b0b0c] text-gray-300 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
        {/* Column 1 */}
        <div>
          <h4 className="text-lg font-semibold mb-2 text-yellow-400">
            WANT TO GET ANY SUPPORT?
          </h4>
          <p className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Let’s
            <br />
            <span className="whitespace-nowrap">
              Discuss <span className="text-yellow-400">!</span>
            </span>
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h5 className="text-lg font-semibold text-white mb-4">Quick Links</h5>
          <ul className="space-y-3">
            {["Home", "About", "Services", "Contact"].map((item) => {
              const href =
                item === "Home" ? "/" : `/home/${item.toLowerCase()}`;
              return (
                <li key={item}>
                  <Link
                    href={href}
                    className="hover:underline hover:text-white transition"
                  >
                    {item}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h5 className="text-lg font-semibold text-white mb-4">Our Company</h5>
          <ul className="space-y-3">
            {[
              "Income Tax",
              "E-File",
              "ITIN",
              "Payroll",
              "Accounting",
              "Bookkeeping",
              "Live Scan Fingerprints",
            ].map((service) => (
              <li key={service}>
                <Link
                  href="/home/services"
                  className="hover:underline hover:text-white transition"
                >
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h5 className="text-lg font-semibold text-white mb-4">
            Contact Info
          </h5>
          <ul className="space-y-3">
            <li>
              <span className="block text-sm uppercase text-gray-400 mb-1">
                Email
              </span>
              <a
                href="mailto:info@californiataxcafe.com"
                className="hover:underline hover:text-white"
              >
                info@californiataxcafe.com, caltaxcafe@gmail.com
              </a>
            </li>
            <li>
              <span className="block text-sm uppercase text-gray-400 mb-1">
                Address
              </span>
              <p>2930 W Imperial Hwy, Suite 336, IngleWood, CA 90303</p>
            </li>
            <li>
              <span className="block text-sm uppercase text-gray-400 mb-1">
                Office/Fax
              </span>
              <p>+1 (310) 316-1241</p>
            </li>
            <li>
              <span className="block text-sm uppercase text-gray-400 mb-1">
                Call Us Now
              </span>
              <a
                href="tel:+13102188136"
                className="text-xl font-semibold text-white hover:text-yellow-400 transition"
              >
                +1 (310) 218-8136
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="flex justify-between border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
        <p>
          © {year} California Tax & Accounting Cafe LLC. All rights reserved.
        </p>
        <div className="flex space-x-4">
          <Link href="www.facebook.com" className="hover:text-gray-400">
            <Facebook size={20} />
          </Link>
          <Link href="www.x.com" className="hover:text-gray-400">
            <Twitter size={20} />
          </Link>
          <Link href="www.instagram.com" className="hover:text-gray-400">
            <Instagram size={20} />
          </Link>
          <Link href="www.linkedin.com" className="hover:text-gray-400">
            <Linkedin size={20} />
          </Link>
        </div>
      </div>
    </footer>
  );
}

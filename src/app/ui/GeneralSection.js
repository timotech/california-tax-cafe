"use client";

import Image from "next/image";
import { Plus, ArrowRight, PiggyBank } from "lucide-react";

export default function Section() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side – Images */}
        <div className="relative flex justify-center md:justify-end">
          {/* First Image */}
          <div className="relative z-10">
            <Image
              src="/images/team2.jpg"
              alt="Team working"
              width={320}
              height={420}
              className="rounded-2xl object-cover shadow-lg"
            />
          </div>

          {/* Second Image (overlapping) */}
          <div className="absolute top-16 left-18 hidden md:block">
            <Image
              src="/images/team1.jpg"
              alt="Meeting room"
              width={320}
              height={420}
              className="rounded-2xl object-cover shadow-lg"
            />
          </div>
        </div>

        {/* Right Side – Text */}
        <div>
          <span className="uppercase tracking-wide text-sm text-gray-500 font-semibold">
            About Us
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 leading-tight">
            With a global reach our firm has been in business since 2008
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Our mission is to provide exceptional Accounting, Taxation & Payroll
            Processing Services to businesses and individuals, helping them
            achieve.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-gray-200 pt-8">
            <div className="group bg-white shadow-sm hover:shadow-md rounded-xl p-5 transition-all duration-300 ease-in-out transform hover:-translate-y-2 cursor-pointer">
              <PiggyBank className="text-yellow-500 w-10 h-10 mb-3" />
              <h3 className="font-semibold text-lg text-gray-900 mb-1 group-hover:text-yellow-600 transition-colors">
                Financial Services
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We specialize in helping you manage and grow your wealth
                strategically
              </p>
            </div>
            <div>
              <p className="text-gray-600 mb-4">
                We help small and growing businesses cut costs, boost
                credibility, and move forward with confidence.
              </p>
              <a
                href="/home/services"
                className="inline-flex items-center space-x-2 bg-gray-900 hover:bg-gray-800 text-white px-5 py-3 rounded-lg font-semibold transition-colors"
              >
                <span>Discover More</span>
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

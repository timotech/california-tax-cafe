"use client";

import Image from "next/image";
import { Plus, ArrowRight } from "lucide-react";

export default function Section() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side – Images */}
        <div className="relative flex justify-center md:justify-end">
          {/* First Image */}
          <div className="relative z-10">
            <Image
              src="/images/team1.jpg"
              alt="Team working"
              width={320}
              height={420}
              className="rounded-2xl object-cover shadow-lg"
            />
          </div>

          {/* Second Image (overlapping) */}
          <div className="absolute top-16 left-18 hidden md:block">
            <Image
              src="/images/team2.jpg"
              alt="Meeting room"
              width={320}
              height={420}
              className="rounded-2xl object-cover shadow-lg"
            />
          </div>

          {/* Overlay card */}
          {/* <div className="absolute bottom-8 left-0 bg-white rounded-xl shadow-lg px-5 py-3 flex items-center space-x-3 z-20">
            <div className="flex -space-x-2">
              <Image
                src="/images/user1.jpg"
                alt="Client 1"
                width={36}
                height={36}
                className="rounded-full border-2 border-white"
              />
              <Image
                src="/images/user2.jpg"
                alt="Client 2"
                width={36}
                height={36}
                className="rounded-full border-2 border-white"
              />
              <Image
                src="/images/user3.jpg"
                alt="Client 3"
                width={36}
                height={36}
                className="rounded-full border-2 border-white"
              />
              <div className="w-9 h-9 flex items-center justify-center rounded-full bg-yellow-500 text-white">
                <Plus size={18} />
              </div>
            </div>
            <span className="font-medium text-gray-700">
              20K+ Customers Worldwide
            </span>
          </div>*/}
        </div>

        {/* Right Side – Text */}
        <div>
          <span className="uppercase tracking-wide text-sm text-gray-500 font-semibold">
            Welcome
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 leading-tight">
            Top strategies for achieving sustainable business
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            We specialize in helping small businesses thrive by providing expert
            guidance in business planning and growth strategy.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-gray-200 pt-8">
            <div>
              <h3 className="text-9xl font-bold text-yellow-500">25+</h3>
              <p className="text-gray-700 mt-2 font-medium">
                Years of working experience
              </p>
            </div>
            <div>
              <p className="text-gray-600 mb-4">
                We help small and growing businesses cut costs, boost
                credibility, and move forward with confidence.
              </p>
              <a
                href="/home/about"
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

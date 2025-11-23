"use client";
import Navbar from "../../ui/Navbar";
import Header from "@/app/ui/Header";
import Footer from "../../ui/Footer";
import { useState } from "react";
import { Mail, Phone, MapPin, ArrowRight, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Demo: Connect to API or service for submissions.");
  };

  return (
    <div>
      <Navbar />
      <Header
        title="Contact Us"
        breadcrumb="Contact"
        image="/images/hero1.jpg"
        animateOnMount
      />
      <main className="pt-24 max-w-7xl mx-auto px-4">
        {/* Intro section */}
        <div className="grid md:grid-cols-3 gap-10 items-center mb-16">
          <div className="md:col-span-2">
            <p className="uppercase text-sm font-semibold text-gray-500 mb-2">
              Why Choose Us
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Feel free to our contact <br />& hire us for your finance !!
            </h2>
          </div>
          <div className="flex items-center space-x-4 justify-center md:justify-end">
            <div className="bg-white shadow-md rounded-xl p-4 flex items-center space-x-3">
              <div className="bg-yellow-400 p-3 rounded-lg">
                <TrendingUp className="text-white" size={28} />
              </div>
              <div>
                <h3 className="text-3xl font-bold">10K+</h3>
                <p className="text-gray-500 text-sm">Projects completed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Email */}
          <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition">
            <Mail className="text-yellow-500 mb-4" size={40} />
            <h4 className="font-semibold text-lg mb-1">
              info@californiataxcafe.com, caltaxcafe@gmail.com
            </h4>
            <p className="text-gray-500 mb-6 text-sm leading-relaxed">
              Provides speed, cost-effectiveness, and the ability to easily send
              files.
            </p>
            <Link
              href="/home/about"
              className="inline-flex items-center text-gray-700 font-medium hover:text-yellow-600 transition"
            >
              Read More <ArrowRight className="ml-2" size={16} />
            </Link>
          </div>

          {/* Phone */}
          <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition">
            <Phone className="text-yellow-500 mb-4" size={40} />
            <h4 className="font-semibold text-lg mb-1">+1 (310) 218-8136</h4>
            <p className="text-gray-500 mb-6 text-sm leading-relaxed">
              Mon to Sat: 09:00am to 05:00pm <br />
              Sunday: 09:00am to 12:00pm
            </p>
            <Link
              href="/home/about"
              className="inline-flex items-center text-gray-700 font-medium hover:text-yellow-600 transition"
            >
              Read More <ArrowRight className="ml-2" size={16} />
            </Link>
          </div>

          {/* Location */}
          <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition">
            <MapPin className="text-yellow-500 mb-4" size={40} />
            <h4 className="font-semibold text-lg mb-1">Location</h4>
            <p className="text-gray-500 mb-6 text-sm leading-relaxed">
              2930 W Imperial Hwy, Suite 336, IngleWood, CA 90303
            </p>
            <Link
              href="/home/about"
              className="inline-flex items-center text-gray-700 font-medium hover:text-yellow-600 transition"
            >
              Read More <ArrowRight className="ml-2" size={16} />
            </Link>
          </div>
        </div>
        <div className="my-16 border-t grid md:grid-cols-3 gap-10 pt-10">
          {/* Left Image */}
          <div className="relative flex justify-center md:justify-start col-span-1">
            <Image
              src="/images/accountant.jpg"
              alt="Accountant Consultant"
              width={420}
              height={500}
              className="rounded-2xl object-cover z-10 shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent rounded-2xl"></div>
          </div>

          {/* Right Form */}
          <div className="col-span-2">
            <h2 className="text-3xl font-bold mb-6">Send us a message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name + Email */}
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  type="email"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              {/* Subject */}
              <input
                type="text"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                placeholder="Subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />

              {/* Message */}
              <textarea
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                placeholder="Message"
                value={form.message}
                rows={10}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />

              {/* Submit Button */}
              <button
                type="submit"
                className="bg-[#d32f2f] hover:bg-[#b71c1c] text-white px-8 py-3 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Google Map Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-6">
            Visit Us at Our Office
          </h2>
          <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps?q=2930+W+Imperial+Hwy,+Suite+336,+Inglewood,+CA+90303&output=embed"
              width="100%"
              height="100%"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0"
            ></iframe>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

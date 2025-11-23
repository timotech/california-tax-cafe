"use client";

import Image from "next/image";
import {
  BarChart2,
  Briefcase,
  FileBarChart,
  PiggyBank,
  DollarSign,
} from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="bg-gray-50 py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12 items-center">
        {/* Left Side - 1/3 width */}
        <div className="relative flex justify-center md:justify-start col-span-1">
          <Image
            src="/images/accountant.jpg"
            alt="Accountant Consultant"
            width={420}
            height={500}
            className="rounded-2xl object-cover z-10"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
        </div>

        {/* Right Side - 2/3 width */}
        <div className="col-span-2">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
            Why choose us as your <br /> accountant consultant?
          </h2>

          {/* Feature Grid */}
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6">
            {[
              {
                icon: <BarChart2 className="text-yellow-500 w-10 h-10 mb-3" />,
                title: "Business Growth",
                desc: "Maximize your tax benefits with our proactive planning and hassle-free approach.",
              },
              {
                icon: <Briefcase className="text-yellow-500 w-10 h-10 mb-3" />,
                title: "Capital Markets",
                desc: "Stay organized and focused on growth while we handle your daily financial tasks.",
              },
              {
                icon: (
                  <FileBarChart className="text-yellow-500 w-10 h-10 mb-3" />
                ),
                title: "Business Planning",
                desc: "Build smart financial plans to ensure your long-term business sustainability.",
              },
              {
                icon: <PiggyBank className="text-yellow-500 w-10 h-10 mb-3" />,
                title: "Financial Planning",
                desc: "We specialize in helping you manage and grow your wealth strategically.",
              },
              {
                icon: <DollarSign className="text-yellow-500 w-10 h-10 mb-3" />,
                title: "Taxes Planning",
                desc: "Stay compliant and efficient with our expert tax advice and financial structuring.",
              },
              {
                cta: true,
              },
            ].map((item, index) =>
              item.cta ? (
                // CTA Card
                <div
                  key={index}
                  className="bg-gray-900 text-white rounded-2xl p-6 flex flex-col justify-center transition-all duration-300 hover:-translate-y-2"
                >
                  <h4 className="font-semibold text-lg mb-3">
                    Explore all our expertises we offer
                  </h4>
                  <a
                    href="/home/services"
                    className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 px-5 py-3 rounded-lg font-medium transition-colors w-fit"
                  >
                    Discover More
                  </a>
                </div>
              ) : (
                // Feature Card
                <div
                  key={index}
                  className="group bg-white shadow-sm hover:shadow-md rounded-xl p-5 transition-all duration-300 ease-in-out transform hover:-translate-y-2 cursor-pointer"
                >
                  {item.icon}
                  <h3 className="font-semibold text-lg text-gray-900 mb-1 group-hover:text-yellow-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

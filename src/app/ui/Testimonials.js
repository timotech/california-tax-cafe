"use client";

import dynamic from "next/dynamic";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// ensure react-slick is only imported client-side
const Slider = dynamic(() => import("react-slick"), { ssr: false });

const testimonials = [
  {
    name: "Naomi Violet",
    title: "CEO & Founder",
    text: "The advice I received from CT was practical and actionable. They made complex financial processes simple and efficient.",
    rating: 5,
  },
  {
    name: "Anna Briggs",
    title: "General Manager",
    text: "Partnering with this consulting team was a game-changer for our business. Their expert insights were invaluable.",
    rating: 4,
  },
  {
    name: "Martin Bailey",
    title: "Advisor",
    text: "Excellent service with great communication. They understood our needs and delivered perfectly.",
    rating: 4,
  },
  {
    name: "Alex Zander",
    title: "Worker",
    text: "They offered exceptional support and financial clarity that helped us scale efficiently.",
    rating: 5,
  },
  {
    name: "Jane Doe",
    title: "Operations Lead",
    text: "Professional, reliable, and knowledgeable. I highly recommend their services.",
    rating: 5,
  },
];

export default function Testimonials() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-4 gap-6 items-stretch">
        {/* Left static panel */}
        <div className="bg-[#E8A922] text-gray-900 rounded-xl p-8 flex flex-col justify-center h-[400px]">
          <p className="uppercase text-sm font-semibold mb-4">
            Customer Satisfaction
          </p>
          <h2 className="text-5xl font-bold mb-2">
            4.9<span className="text-xl">/5</span>
          </h2>
          <p className="text-base leading-relaxed">
            We’ve delivered{" "}
            <a href="#" className="underline font-semibold">
              56+ projects
            </a>{" "}
            that help companies generate real results.
          </p>
        </div>

        {/* Slider (3 columns) */}
        <div className="col-span-3 overflow-hidden">
          <Slider {...settings}>
            {testimonials.map((t, idx) => (
              <div key={idx} className="px-3">
                <div className="bg-white rounded-xl shadow p-6 h-[400px] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-2">
                  <div>
                    <div className="flex gap-1 text-yellow-500 mb-3">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <p className="italic text-lg text-gray-600 mb-6">
                      “{t.text}”
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{t.name}</p>
                    <p className="text-sm text-gray-500">{t.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}

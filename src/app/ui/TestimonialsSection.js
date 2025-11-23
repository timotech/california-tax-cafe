"use client";
import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Naomi Violet",
      role: "CEO & Founder",
      rating: 5,
      text: "The advice I received from Gudfin was practical and actionable. They made complex financial processes simple and efficient.",
    },
    {
      name: "Anna Briggs",
      role: "General Manager",
      rating: 4,
      text: "Partnering with this financial consulting team was a game-changer for our business. Their expertise and dedication are unmatched.",
    },
    {
      name: "Martin Bailey",
      role: "Advisor",
      rating: 5,
      text: "Professional, proactive, and incredibly knowledgeable. They helped us streamline operations and boost financial efficiency.",
    },
    {
      name: "Alex Zander",
      role: "Worker",
      rating: 4,
      text: "Their advice and insights helped our small business thrive during a challenging year. Highly recommended!",
    },
    {
      name: "Sophie Turner",
      role: "Entrepreneur",
      rating: 5,
      text: "Fantastic experience. They simplified the complex tax process and saved us both time and money.",
    },
  ];

  const [index, setIndex] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Always show 3 visible testimonials
  const visible = [
    testimonials[index % testimonials.length],
    testimonials[(index + 1) % testimonials.length],
    testimonials[(index + 2) % testimonials.length],
  ];

  return (
    <section className="py-16 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-sm uppercase tracking-wide text-gray-600">
            Testimonials
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">
            What our customers say?
          </h2>
        </div>

        {/* Grid: 1 static + 3 sliding columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Static Left Column */}
          <div className="bg-yellow-500 rounded-xl p-8 flex flex-col justify-center text-gray-900 h-full min-h-[400px]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide">
                Customer Satisfaction
              </p>
              <h3 className="text-5xl font-bold mt-4">
                4.9<span className="text-2xl font-medium">/5</span>
              </h3>
              <p className="mt-4">
                We’ve delivered{" "}
                <span className="underline font-semibold">56+ projects</span>{" "}
                that help companies generate real results.
              </p>
            </div>
          </div>

          {/* Carousel Section */}
          <div className="md:col-span-3 overflow-hidden relative">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${index * (100 / 3)}%)`,
                width: `${(testimonials.length + 3) * (100 / 3)}%`,
              }}
            >
              {[...testimonials, ...testimonials.slice(0, 3)].map((t, i) => (
                <div
                  key={i}
                  className="w-1/3 px-4 flex-shrink-0"
                  style={{ minWidth: "33.3333%" }}
                >
                  <div className="bg-white rounded-xl shadow-md p-8 h-[400px] flex flex-col justify-between relative">
                    <div>
                      <div className="flex items-center mb-3">
                        {[...Array(5)].map((_, starIndex) => (
                          <Star
                            key={starIndex}
                            size={18}
                            className={`${
                              starIndex < t.rating
                                ? "text-yellow-400 fill-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                        <Quote className="ml-auto text-gray-400" size={20} />
                      </div>
                      <p className="text-gray-600 italic leading-relaxed">
                        “{t.text}”
                      </p>
                    </div>
                    <div className="mt-6">
                      <p className="font-semibold text-gray-900">{t.name}</p>
                      <p className="text-sm text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

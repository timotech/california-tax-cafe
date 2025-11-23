"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay } from "swiper/modules";
import { useState } from "react";
import "swiper/css";
import "swiper/css/effect-fade";

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [
    {
      id: 1,
      image: "/images/hero1.jpg",
      title: "Financial Advisor",
      subtitle: "Tax, Accounting & Payroll Services",
    },
    {
      id: 2,
      image: "/images/hero2.jpg",
      title: "Professional Tax Assistance",
      subtitle: "E-File, ITIN, Payroll & More",
    },
    {
      id: 3,
      image: "/images/hero3.jpg",
      title: "Reliable Bookkeeping",
      subtitle: "Small Business Friendly",
    },
  ];

  return (
    <div className="relative h-screen overflow-hidden">
      <Swiper
        modules={[EffectFade, Autoplay]}
        effect="fade"
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        loop
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="h-full"
      >
        {slides.map((s, index) => (
          <SwiperSlide key={s.id}>
            <div
              className="h-full w-full bg-cover bg-center relative"
              style={{ backgroundImage: `url(${s.image})` }}
            >
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/40"></div>

              {/* Text content */}
              <div className="container mx-auto h-full flex items-center px-6 translate-y-[35px]">
                <div className="max-w-2xl z-10">
                  <motion.h1
                    key={`${index}-title`}
                    initial={{ x: -120, opacity: 0 }}
                    animate={{
                      x: activeIndex === index ? 0 : -120,
                      opacity: activeIndex === index ? 1 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 60, damping: 20 }}
                    className="text-5xl md:text-7xl font-extrabold text-white leading-tight"
                  >
                    {s.title}
                  </motion.h1>

                  <motion.p
                    key={`${index}-subtitle`}
                    initial={{ x: -100, opacity: 0 }}
                    animate={{
                      x: activeIndex === index ? 0 : -100,
                      opacity: activeIndex === index ? 1 : 0,
                    }}
                    transition={{ delay: 0.15 }}
                    className="mt-4 text-lg text-gray-100"
                  >
                    {s.subtitle}
                  </motion.p>

                  <motion.div
                    key={`${index}-button`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: activeIndex === index ? 1 : 0,
                      y: activeIndex === index ? 0 : 20,
                    }}
                    transition={{ delay: 0.3 }}
                    className="mt-6"
                  >
                    <a
                      href="/contact"
                      className="inline-block bg-[#d32f2f] hover:bg-[#b71c1c] text-white px-6 py-3 rounded-lg font-semibold shadow-lg"
                    >
                      Book a Consultation
                    </a>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

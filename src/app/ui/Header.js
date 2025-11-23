"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Header({ title, breadcrumb, image, animateOnMount }) {
  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${image}')`,
        }}
      >
        <div className="absolute inset-0 bg-black/50" /> {/* overlay */}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full max-w-6xl mx-auto px-6 pb-16 text-white">
        {/* Breadcrumb */}
        <div className="text-sm md:text-base mb-2">
          <Link href="/" className="hover:text-yellow-400">
            Home
          </Link>
          {breadcrumb && (
            <>
              <span className="mx-2">/</span>
              <span className="text-yellow-400 font-semibold">
                {breadcrumb}
              </span>
            </>
          )}
        </div>

        {/* Title animation */}
        <motion.h1
          initial={{ y: 60, opacity: 0 }}
          {...(animateOnMount
            ? { animate: { y: 0, opacity: 1 } }
            : { whileInView: { y: 0, opacity: 1 }, viewport: { once: true } })}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold"
        >
          {title}
        </motion.h1>
      </div>
    </section>
  );
}

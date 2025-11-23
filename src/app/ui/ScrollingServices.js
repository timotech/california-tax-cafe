"use client";

export default function ScrollingServices() {
  const services = [
    "Financial Planning",
    "Investment Management",
    "Insurance Consulting",
    "Business Planning",
    "Audit Assurance",
    "Tax Advisory",
    "Corporate Finance",
    "Risk Management",
  ];

  return (
    <div className="bg-yellow-500 overflow-hidden py-10 relative">
      <div className="whitespace-nowrap flex items-center animate-scroll">
        {services.concat(services).map((service, index) => (
          <span
            key={index}
            className="text-gray-900 font-semibold text-2xl mx-6 flex items-center"
          >
            {service}
            <span className="mx-6 text-white text-2xl">✶</span>
          </span>
        ))}
      </div>

      {/* Gradient fade edges for elegance */}
      <div className="absolute top-0 left-0 w-16 h-full bg-gradient-to-r from-yellow-500 to-transparent"></div>
      <div className="absolute top-0 right-0 w-16 h-full bg-gradient-to-l from-yellow-500 to-transparent"></div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          display: inline-flex;
          animation: scroll 45s linear infinite;
        }
      `}</style>
    </div>
  );
}

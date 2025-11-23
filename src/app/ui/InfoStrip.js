"use client";

import { Users, Briefcase, PieChart, BarChart3 } from "lucide-react";

export default function InfoStrip() {
  const items = [
    {
      id: 1,
      icon: <Users className="w-8 h-8 text-yellow-500" />,
      text: "World-class services",
    },
    {
      id: 2,
      icon: <Briefcase className="w-8 h-8 text-yellow-500" />,
      text: "Experience strategy",
    },
    {
      id: 3,
      icon: <PieChart className="w-8 h-8 text-yellow-500" />,
      text: "Award winning agency",
    },
    {
      id: 4,
      icon: <BarChart3 className="w-8 h-8 text-yellow-500" />,
      text: "Grow your business",
    },
  ];

  return (
    <section className="bg-white py-10 border-t border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-2 text-center">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-center space-x-3"
          >
            {item.icon}
            <span className="text-gray-800 font-medium text-lg">
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

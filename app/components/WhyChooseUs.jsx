"use client";

import { features } from "@/lib/data";
import Image from "next/image";


const WhyChooseUs = () => {
  return (
    <section className="py-2 px-6 max-w-7xl mx-auto">
      <h2 className="text-center text-3xl sm:text-4xl font-bold text-gray-900 mb-12">
        Why Choose Us
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((item, idx) => (
          <div
            key={idx}
            className="relative bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-xl transition duration-300 group"
          >
            {/* Decorative wave corner */}
            <div className="absolute top-0 right-0 w-24 h-24 opacity-50">
              <Image
                src="/wave-pattern.jpg"
                alt="pattern"
                fill
                className="object-cover opacity-20 group-hover:opacity-40 transition"
              />
            </div>

            {/* Icon Container */}
            <div className="w-14 h-14 bg-green-600 rounded-lg flex items-center justify-center mb-4 shadow-md">
              {item.icon}
            </div>

            {/* Title */}
            <h3 className="font-semibold text-lg text-gray-900 mb-2">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;

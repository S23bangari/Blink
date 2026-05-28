"use client";
import React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { trendingDestinations } from "@/lib/data";

const BestSellerDesktop = () => {
  const scrollRef = React.useRef(null);

  const handleScroll = (dir) => {
    if (!scrollRef.current) return;
    const scrollAmount = 300;
    scrollRef.current.scrollLeft +=
      dir === "left" ? -scrollAmount : scrollAmount;
  };

  return (
    <div className="mt-12 mb-16 px-6 md:px-20">
      {/* Title Section */}
      <div className="flex justify-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-black text-center">
          Popular and Best Selling Package
        </h1>
      </div>

      {/* Carousel */}
      <div className="relative">
        <div
          ref={scrollRef}
          className="
            flex gap-8 overflow-x-auto scroll-smooth pb-6 scrollbar-hide select-none 
            cursor-grab active:cursor-grabbing
          "
        >
          {trendingDestinations.map((trip) => (
            <div
              key={trip.id}
              className="
                shrink-0 w-80 h-[410px] rounded-3xl bg-white shadow-md hover:shadow-2xl
                overflow-hidden border border-gray-100 transition-all duration-300 ease-out
                hover:-translate-y-1
              "
            >
              {/* Image */}
              <div className="relative h-[65%] w-full overflow-hidden group">
                <Image
                  src={trip.image}
                  alt={trip.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  draggable="false"
                />

                {/* Discount badge */}
                {trip.discount && (
                  <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {trip.discount}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="h-[35%] bg-white flex flex-col justify-between p-4">
                <div>
                  {/* Duration */}
                  <span className="bg-green-50 text-green-700 text-xs font-semibold px-3 py-1 rounded-full w-fit mb-3 block">
                    {trip.duration}
                  </span>

                  {/* Title */}
                  <h1 className="text-base font-bold text-gray-900 mb-1 line-clamp-2">
                    {trip.title}
                  </h1>
                </div>

                {/* Price Section */}
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-green-600">
                    {trip.price}
                  </span>
                  {trip.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">
                      {trip.originalPrice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Buttons (Desktop Only) */}
        <button
          onClick={() => handleScroll("left")}
          className="hidden md:flex absolute top-1/2 left-4 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-md z-10 transition"
        >
          <ChevronLeft className="text-green-600" size={24} />
        </button>
        <button
          onClick={() => handleScroll("right")}
          className="hidden md:flex absolute top-1/2 right-4 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-md z-10 transition"
        >
          <ChevronRight className="text-green-600" size={24} />
        </button>
      </div>
    </div>
  );
};

export default BestSellerDesktop;

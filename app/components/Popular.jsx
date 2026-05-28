"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export default function Popular({ packages = [] }) {
  const [currentImageIndex, setCurrentImageIndex] = useState({});
  const scrollRef = useRef(null);

  const nextSlide = (id, total) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [id]: ((prev[id] || 0) + 1) % total,
    }));
  };

  const prevSlide = (id, total) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [id]: ((prev[id] || 0) - 1 + total) % total,
    }));
  };

  const addCommas = (num) =>
    num?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  const handleScroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = 350;
    scrollRef.current.scrollLeft +=
      direction === "left" ? -scrollAmount : scrollAmount;
  };

  return (
    <div className="w-full md:max-w-7xl mx-auto mt-8 px-4 md:px-10 py-10 bg-gray-50">
      <h1 className="text-2xl md:text-3xl mb-8 font-bold text-center text-black">
        Popular <span className="hidden md:inline"> & Best Selling </span>
        Packages
      </h1>

      <div className="relative">
        {/* Horizontal Scroll Container */}
        <div
          ref={scrollRef}
          className="flex gap-4 md:gap-6 overflow-x-auto scroll-smooth pb-6 scrollbar-hide select-none cursor-grab active:cursor-grabbing"
        >
          {packages.map((trip) => {
            const currentIndex = currentImageIndex[trip._id] || 0;
            const totalImages = trip.images.length;

            return (
              <div
                key={trip._id}
                className="
                  shrink-0 bg-white rounded-2xl shadow-lg overflow-hidden 
                  border border-gray-200 hover:shadow-xl transition-shadow 
                  duration-300 w-[320px]
                "
              >
                {/* Image Section */}
                <div className="relative w-full h-40 sm:h-44 md:h-48 bg-gray-100 overflow-hidden">
                  <Image
                    src={trip.images[currentIndex]}
                    alt={trip.name}
                    fill
                    className="object-cover"
                  />

                  {/* Left arrow */}
                  <button
                    onClick={() => prevSlide(trip._id, totalImages)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full shadow-md"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  {/* Right arrow */}
                  <button
                    onClick={() => nextSlide(trip._id, totalImages)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full shadow-md"
                  >
                    <ChevronRight size={20} />
                  </button>

                  {/* Dots */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {trip.images.map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === currentIndex
                            ? "w-6 bg-white"
                            : "w-1.5 bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-4 flex flex-col gap-2">
                  {/* Duration + Rating */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      {trip.duration}
                    </span>

                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold text-gray-800">
                        4.5
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="capitalize text-base font-bold text-gray-900 line-clamp-2 leading-snug">
                    {trip.name}
                  </h2>

                  {/* Pricing */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm text-gray-500 line-through font-semibold">
                      ₹{addCommas(trip.originalPrice)}
                    </span>

                    {trip.discount > 0 && (
                      <span className="text-xs text-green-700 font-semibold border border-green-400 bg-green-400 px-2 py-1 rounded-sm">
                        SAVE {trip.discount}%
                      </span>
                    )}
                  </div>

                  {/* Final Price */}
                  <h1 className="text-2xl font-bold text-gray-900">
                    ₹{addCommas(trip.price)}
                    <span className="text-sm font-normal text-gray-500">
                      {" "}
                      /Adult
                    </span>
                  </h1>

                  {/* WhatsApp + View Button */}
                  <div className="flex items-center gap-3 mt-2 w-full">
                    {/* WhatsApp */}
                    <Link href='https:"//wa.me/919999999999'>
                      <div className="p-2 bg-green-100 rounded-full cursor-pointer hover:bg-green-200 transition">
                        <Image
                          src="/whatsapp.svg"
                          alt="WhatsApp"
                          width={24}
                          height={24}
                          className="object-contain"
                        />
                      </div>
                    </Link>

                    {/* View Details */}
                    <div className="flex-1">
                      <Link
                        href={`/${trip.destinationType}/${trip.destination?.slug}/${trip.slug}`}
                      >
                        <button className="w-full bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-2 rounded-xl">
                          View Details
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation buttons (Desktop Only) */}
        <button
          onClick={() => handleScroll("left")}
          className="hidden md:flex absolute top-1/2 left-2 -translate-y-1/2 bg-white/90 hover:bg-green-50 p-3 rounded-full shadow-md z-20"
        >
          <ChevronLeft size={24} className="text-green-700" />
        </button>

        <button
          onClick={() => handleScroll("right")}
          className="hidden md:flex absolute top-1/2 right-2 -translate-y-1/2 bg-white/90 hover:bg-green-50 p-3 rounded-full shadow-md z-20"
        >
          <ChevronRight size={24} className="text-green-700" />
        </button>
      </div>
    </div>
  );
}

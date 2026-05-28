"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fetchInternationalTrips } from "@/lib/api";
const InternationalTripsDesktop = () => {
  const scrollRef = useRef(null);
  const [destinations, setDestinations] = useState([]);

  // Fetch International Trips
  useEffect(() => {
    const loadTrips = async () => {
      const trips = await fetchInternationalTrips();
      setDestinations(trips);
    };
    loadTrips();
  }, []);

  const handleScroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = 400;
    scrollRef.current.scrollLeft +=
      direction === "left" ? -scrollAmount : scrollAmount;
  };

  return (
    <div className="max-w-7xl mx-auto mt-12 mb-16 px-6 md:px-20">
      {/* Section Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-black mb-10">
        International Trips
      </h1>

      {/* Carousel */}
      <div className="relative">
        <div
          ref={scrollRef}
          className="
            flex gap-8 overflow-x-auto scroll-smooth pb-6 scrollbar-hide select-none 
            cursor-grab active:cursor-grabbing
          "
        >
          {destinations.map((trip) => {
            const imageUrl = trip.images?.[0] || "/placeholder.png";

            return (
              <Link
                key={trip._id}
                href={`/${trip.category}/${trip.slug}`}
                className="shrink-0 relative rounded-3xl w-80 h-[420px] overflow-hidden 
                bg-gray-100 shadow-md hover:shadow-2xl transition-all duration-300 ease-out 
                hover:-translate-y-1"
              >
                {/* Background Image */}
                <Image
                  src={imageUrl}
                  alt={trip.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                  draggable="false"
                  priority
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>

                {/* Text content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <h2 className= "capitalize text-lg md:text-xl font-semibold mb-1 leading-tight">
                    {trip.name}
                  </h2>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => handleScroll("left")}
          className="
            hidden md:flex absolute top-1/2 left-2 md:left-4 -translate-y-1/2 
            bg-white/90 hover:bg-green-50 p-3 rounded-full shadow-md z-20 transition
          "
        >
          <ChevronLeft size={24} className="text-green-700" />
        </button>

        <button
          onClick={() => handleScroll("right")}
          className="
            hidden md:flex absolute top-1/2 right-2 md:right-4 -translate-y-1/2 
            bg-white/90 hover:bg-green-50 p-3 rounded-full shadow-md z-20 transition
          "
        >
          <ChevronRight size={24} className="text-green-700" />
        </button>
      </div>
    </div>
  );
};

export default InternationalTripsDesktop;

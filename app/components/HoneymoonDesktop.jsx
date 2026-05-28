"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fetchHoneymoonTrips } from "@/lib/api";

const HoneymoonDesktop = () => {
  const scrollRef = useRef(null);
  const [destinations, setDestinations] = useState([]);

  // Fetch Honeymoon Trips
  useEffect(() => {
    const loadTrips = async () => {
      const trips = await fetchHoneymoonTrips();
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
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-black mb-10">
        Honeymoon Packages 💕
      </h1>

      {/* Carousel Section */}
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
               href={`/${trip.destinationType}/${trip.destination?.slug}/${trip.slug}`}
                className="
                shrink-0 w-80 h-[410px] rounded-3xl bg-white shadow-md hover:shadow-2xl 
                overflow-hidden border border-gray-100 transition-all duration-300 ease-out 
                hover:-translate-y-1 relative
              "
              >
                {/* Image Section - Full Space */}
                <Image
                  src={imageUrl}
                  alt={trip.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  draggable="false"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/20"></div>

                {/* Content Section - On Top */}
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  {/* Title */}
                  <div>
                    <h1 className="capitalize text-xl font-bold text-white mb-1 line-clamp-2">
                      {trip.destination?.name || trip.destination}
                    </h1>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Scroll Arrows */}
        <button
          onClick={() => handleScroll("left")}
          className="
            hidden md:flex absolute top-1/2 left-2 md:left-4 -translate-y-1/2 
            bg-white/90 hover:bg-pink-50 p-3 rounded-full shadow-md z-20 transition
          "
        >
          <ChevronLeft size={24} className="text-pink-600" />
        </button>

        <button
          onClick={() => handleScroll("right")}
          className="
            hidden md:flex absolute top-1/2 right-2 md:right-4 -translate-y-1/2 
            bg-white/90 hover:bg-pink-50 p-3 rounded-full shadow-md z-20 transition
          "
        >
          <ChevronRight size={24} className="text-pink-600" />
        </button>
      </div>
    </div>
  );
};

export default HoneymoonDesktop;

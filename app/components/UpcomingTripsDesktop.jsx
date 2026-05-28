"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { fetchUpcomingTrips } from "@/lib/api";

const UpcomingTripsDesktop = () => {
  const scrollRef = useRef(null);
  const [upcomingTips, setUpcomingTips] = useState([]);

  // Fetch Upcoming Trips
  useEffect(() => {
    const loadTrips = async () => {
      const trips = await fetchUpcomingTrips();
      setUpcomingTips(trips);
    };
    loadTrips();
  }, []);

  const handleScroll = (dir) => {
    if (!scrollRef.current) return;
    const scrollAmount = 300;
    scrollRef.current.scrollLeft +=
      dir === "left" ? -scrollAmount : scrollAmount;
  };

  const addCommasToNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div className="relative max-w-7xl mx-auto mt-4 px-10 py-10">
      <h1 className="text-3xl mb-8 font-bold text-center text-black">
        Upcoming Trips
      </h1>
      <div
        ref={scrollRef}
        className="
          flex overflow-x-auto gap-8 scroll-smooth scrollbar-hide pb-6
          justify-start cursor-grab active:cursor-grabbing
          px-6
        "
      >
        {upcomingTips.map((trip) => {
          const imageUrl = trip.images?.[0] || "/placeholder.png"
          return (
          <div
            key={trip._id}
            className="
              w-72 shrink-0 bg-white rounded-3xl shadow-lg hover:shadow-2xl
              transition-all duration-300 overflow-hidden border border-gray-200
            "
          >
            {/* Image Section */}
            <div className="relative h-56 w-full overflow-hidden group">
              <Image
                src={imageUrl}
                alt={trip.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                draggable="false"
              />

              {/* Discount Badge */}
              {trip.discount && (
                <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-md">
                  {trip.discount} % Off
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className="capitalize px-5 py-4 space-y-3">
              {/* Duration */}
              <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                {trip.duration}
              </span>

              {/* Destination */}
              <h1 className="text-lg font-bold text-gray-900">
                {trip.destination?.name || trip.destination}
              </h1>

              {/* Price Section */}
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-green-600">
                  ₹ {addCommasToNumber(trip.price)}
                </span>
                {trip.originalPrice && (
                  <span className="text-sm text-gray-400 line-through">
                    ₹ {addCommasToNumber(trip.originalPrice)}
                  </span>
                )}
              </div>

              {/* Buttons */}
              <div className="flex gap-2 pt-2">
                <button className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded-lg transition duration-200">
                  Book Now
                </button>
                <Link
                  href={`/${trip.destinationType}/${trip.destination?.slug}/${trip.slug}`}
                  className="flex-1"
                >
                  <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 rounded-lg transition duration-200">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )
      })} 
      </div>

      {/* Scroll Buttons */}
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
  );
};

export default UpcomingTripsDesktop;

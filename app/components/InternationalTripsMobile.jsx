"use client";
import React, { useEffect, useState } from "react";
import ThreeDCardCarousel from "@/components/ThreeDCardCarousel";
import { fetchInternationalTrips } from "@/lib/api";

const InternationalTripsMobile = () => {
  const [internationalTrips, setInternationalTrips] = useState([]);

  useEffect(() => {
    const loadTrips = async () => {
      const trips = await fetchInternationalTrips();
      setInternationalTrips(trips);
    };
    loadTrips();
  }, []);

  return (
    <main className="flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-black mb-2 mt-8">
        International Trips 
      </h1>
      <ThreeDCardCarousel cards={internationalTrips} />
    </main>
  );
};

export default InternationalTripsMobile;

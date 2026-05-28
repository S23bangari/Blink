"use client";
import React, { useEffect, useState } from "react";
import ThreeDCardCarousel from "@/components/ThreeDCardCarousel";
import { fetchDomesticTrips } from "@/lib/api";

const DomesticTripsMobile = () => {
    const [destinations, setDestinations] = useState([]);
  
    // Fetch Domestic Trips
    useEffect(() => {
      const loadTrips = async () => {
        const trips = await fetchDomesticTrips();
        setDestinations(trips);
      };
      loadTrips();
    }, []);
  const domesticTrips = destinations;
  return (
    <main className="flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-black mb-2 mt-8">
        Domestic Trips
      </h1>
      <ThreeDCardCarousel cards={domesticTrips} />
    </main>
  );
};

export default DomesticTripsMobile;

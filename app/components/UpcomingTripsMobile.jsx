"use client";
import React, { useEffect, useState } from "react";
import ThreeDCardCarousel from "@/components/ThreeDCardCarousel";
import { fetchUpcomingTrips } from "@/lib/api";

export default function UpcomingTripsMobile() {
  const [upcomingTips, setUpcomingTips] = useState([]);

  useEffect(() => {
    const loadTrips = async () => {
      const trips = await fetchUpcomingTrips();
      setUpcomingTips(trips);
    };
    loadTrips();
  }, []);

  return (
    <main className="flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-black mb-2 mt-8">
        Upcoming Trips
      </h1>
      <ThreeDCardCarousel cards={upcomingTips} />
    </main>
  );
}

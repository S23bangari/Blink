"use client";

import React, { useState, useEffect } from "react";
import { fetchPackages } from "@/lib/api";
import Popular from "@/app/components/Popular";
import { Search } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function ExploreToursPage() {
  const router = useRouter();
  const [packages, setPackages] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchPackages();
        setPackages(data);
        setFiltered(data);
      } catch (e) {
        console.error("Error:", e);
      }
    };
    load();
  }, []);

  // Search filter
  useEffect(() => {
    const result = packages.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [search, packages]);

  // Category Filters
  const handleFilter = (type) => {
    setActiveFilter(type);

    if (type === "all") return setFiltered(packages);

    const result = packages.filter((p) => {
      // For domestic/international, filter by destinationType
      if (type === "international" || type === "domestic") {
        return p.destinationType.toLowerCase() === type.toLowerCase();
      }
      // For package types like honeymoon, adventure, etc., check packageType array
      return p.packageType && p.packageType.includes(type);
    });

    setFiltered(result);
  };

  // Search handler
  const handleSearch = () => {
    if (search.trim() === "") return;
    router.push(`/search?q=${encodeURIComponent(search)}`);
  };
  return (
    <main className="w-full min-h-screen bg-gray-50 pb-20">
      {/* HERO SECTION */}
      <section className="relative w-full h-[300px] md:h-[380px] bg-black">
        <Image
          src="/aboutUs.jpg"
          alt="Explore Tours"
          fill
          className="object-cover opacity-70"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
            Explore Tours Across the World
          </h1>
          <p className="text-gray-200 text-sm md:text-base mt-3 max-w-2xl">
            Find curated travel packages for your next unforgettable experience.
          </p>

          {/* Search Input */}
          <div className="relative w-full max-w-xl mt-6">
            <input
              type="text"
              placeholder="Search for destinations or packages..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-5 py-3 rounded-full bg-white shadow-md text-gray-800 
                         focus:outline-none focus:ring-2 focus:ring-orange-500"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
            />
            <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500" />
          </div>
        </div>
      </section>

      {/* FILTER BUTTONS */}
      <section className="max-w-7xl mx-auto px-4 mt-10">
        <h2 className="text-lg md:text-2xl font-bold mb-5 text-gray-900">
          Filter Tours
        </h2>

        <div className="flex gap-3 md:gap-5 overflow-x-auto pb-3">
          {[
            { key: "all", label: "All Tours" },
            { key: "international", label: "International" },
            { key: "domestic", label: "Domestic" },
            { key: "honeymoon", label: "Honeymoon" },
            { key: "adventure", label: "Adventure" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => handleFilter(item.key)}
              className={`px-5 py-2 whitespace-nowrap rounded-full border 
                ${
                  activeFilter === item.key
                    ? "bg-orange-500 text-white border-orange-500"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                }
                text-sm md:text-base font-medium transition`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* PACKAGE RESULTS */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <h2 className="text-xl font-bold text-gray-900">
          Showing {filtered.length} Tours
        </h2>

        {filtered.length === 0 ? (
          <p className="text-gray-500 text-center">
            No tours found for your search.
          </p>
        ) : (
          <Popular packages={filtered} />
        )}
      </section>
    </main>
  );
}

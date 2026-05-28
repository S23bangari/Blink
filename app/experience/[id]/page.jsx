"use client";
import React, { useEffect, useState } from "react";
import Popular from "@/app/components/Popular";
import { useParams } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";

export default function Experience() {
  const params = useParams();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch packages by Experience ID
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/admin/packages/${params.id}`);
        const data = await res.json();

        setPackages(Array.isArray(data) ? data : []);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching packages:", error);
        setLoading(false);
      }
    }
    load();
  }, [params.id]);

  // Loading UI
  if (loading) {
    return (
      <div className="w-full h-[70vh] flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <main className="w-full min-h-screen bg-gray-50 pb-20">
      {/* PAGE HEADER */}
      <div className="max-w-7xl mx-auto px-4 md:px-10 pt-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 capitalize text-center">
          {params.id.replace(/-/g, " ")}
        </h1>

        <p className="mt-3 text-center text-gray-600 max-w-2xl mx-auto">
          Explore the best curated packages based on your selected travel
          experience.
        </p>
      </div>

      {/* If no packages */}
      {packages.length === 0 ? (
        <div className="w-full flex items-center justify-center mt-20">
          <p className="text-gray-600 text-lg">
            No packages found for this experience.
          </p>
        </div>
      ) : (
        <div className="mt-10">
          <Popular packages={packages} />
        </div>
      )}
    </main>
  );
}

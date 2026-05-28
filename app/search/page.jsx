"use client";
import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Popular from "@/app/components/Popular";

function SearchContent() {
  const params = useSearchParams();
  const query = params.get("q")?.toLowerCase() || "";

  const [results, setResults] = useState([]);

  useEffect(() => {
    async function fetchResults() {
      const res = await fetch(`/api/search?q=${query}`);
      const data = await res.json();
      setResults(data);
    }
    fetchResults();
  }, [query]);

  return (
    <main className="px-4 md:px-10 py-10">
      <h1 className="text-3xl font-bold mb-6 text-center capitalize">
        Search: {query}
      </h1>
      {results.length === 0 ? (
        <p className="text-gray-500 text-center">
          No packages found matching your search.
        </p>
      ) : (
        <Popular packages={results} />
      )}
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="text-center py-10">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}

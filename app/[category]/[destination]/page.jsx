"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import Popular from "@/app/components/Popular";
import WhyChooseUs from "@/app/components/WhyChooseUs";
import Faq from "@/app/components/Faq";
import Reviews from "@/app/components/Reviews";

export default function DestinationPage() {
  const params = useParams();
  const router = useRouter();
  const { category, destination } = params;

  const [dest, setDest] = useState(null);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  const [slide, setSlide] = useState(0);

  // Auto-slide for hero
  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((prev) => {
        if (!dest?.images) return 0;
        return (prev + 1) % dest.images.length;
      });
    }, 3500);

    return () => clearInterval(timer);
  }, [dest]);

  // Fetch destination & its packages
  useEffect(() => {
    async function load() {
      try {
        // Fetch destination by slug
        const destRes = await fetch(
          `/api/admin/destination?slug=${destination}`
        );
        const destData = await destRes.json();

        if (!destData || destData.length === 0) {
          setLoading(false);
          return;
        }

        const destObj = Array.isArray(destData) ? destData[0] : destData;
        setDest(destObj);

        // Fetch packages for this destination
        const pkgRes = await fetch(`/api/admin/packages`, {
          cache: "no-store",
        });
        const pkgData = await pkgRes.json();

        // Filter packages by destination
        const filtered = Array.isArray(pkgData)
          ? pkgData.filter((p) => p.destination._id === destObj._id)
          : [];

        setPackages(filtered);
      } catch (e) {
        console.error("Error loading destination:", e);
      }
      setLoading(false);
    }
    load();
  }, [destination]);

  const handlePrevSlide = () => {
    setSlide(
      (prev) =>
        (prev - 1 + (dest?.images?.length || 1)) % (dest?.images?.length || 1)
    );
  };
  const handleNextSlide = () => {
    setSlide((prev) => (prev + 1) % (dest?.images?.length || 1));
  };

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <Spinner /> Loading...
      </div>
    );
  }

  if (!dest) {
    return (
      <div className="h-screen flex justify-center items-center text-xl">
        Destination not found
      </div>
    );
  }

  // Find cheapest package
  const lowestPrice = packages.length
    ? Math.min(...packages.map((p) => p.price || 99999))
    : null;

  return (
    <div className="w-full">
      {/* -------------------- HERO SECTION -------------------- */}
      <div className="relative w-full h-[70vh] md:h-[70vh] overflow-hidden">
        {/* Slide Images */}
        {dest.images?.map((img, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ${
              slide === i ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={img}
              alt={dest.name}
              fill
              className="object-cover"
              priority={i === 0}
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
        ))}

        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-20 text-white">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">
            Best {dest.name} Tour Packages 2025
          </h1>

          <p className="text-lg md:text-xl mb-6 text-white/90">
            The Land of Smiles and Endless Wonders.
          </p>

          {lowestPrice && (
            <p className="text-lg md:text-xl font-semibold mb-6">
              Starting Price:{" "}
              <span className="text-yellow-400 font-bold">
                ₹{lowestPrice.toLocaleString()}
              </span>{" "}
              / Per Person
            </p>
          )}

          <button
            onClick={() => {
              if (packages.length > 0) {
                router.push(`/${category}/${destination}/${packages[0].slug}`);
              }
            }}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded-full flex items-center gap-2 w-max"
          >
            Request a Callback
            <ArrowRight size={20} />
          </button>
        </div>
        {/* Navigation Arrows */}
        <div className="hidden md:flex absolute inset-y-1/2 left-4 right-4 justify-between items-center transform -translate-y-1/2 z-10">
          <button
            onClick={handlePrevSlide}
            className="bg-white/30 hover:bg-white/50 text-white p-2 rounded-full transition backdrop-blur-sm"
            aria-label="Previous slide"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={handleNextSlide}
            className="bg-white/30 hover:bg-white/50 text-white p-2 rounded-full transition backdrop-blur-sm"
            aria-label="Next slide"
          >
            <ChevronRight size={28} />
          </button>
        </div>
        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 flex gap-2">
          {dest.images?.map((_, index) => (
            <button
              key={index}
              onClick={() => handleSlideChange(index)}
              className={`w-6 h-1 transition ${
                index === slide ? "bg-white" : "bg-white/50 hover:bg-white/75"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* ---- Description ---- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="capitalize text-2xl font-bold mb-4 ">
          About {dest.name} Tour Package
        </h1>
        <p className="text-lg text-gray-700">{dest.description}</p>
      </div>

      {/* ---- Below this you can show packages grid (optional) ---- */}

      {packages.length > 0 && <Popular packages={packages} />}

      {/* WhyChooseUs component */}
      <WhyChooseUs />

      {/* Reviews Section */}
      <Reviews />
    </div>
  );
}

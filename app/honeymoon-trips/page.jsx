"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { Star, Clock } from "lucide-react";
import HoneymoonDesktop from "../components/HoneymoonDesktop";
import HoneymoonMobile from "../components/HoneymoonMobile";

const HoneymoonTrips = () => {
  const tours = [
    {
      image:
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
      duration: "8 N / 9 D",
      title: "The Ultimate Tokyo Finish: Experiencing the Contrasts of",
      originalPrice: 250000.0,
      price: 252640.0,
      discount: 2640,
    },
    {
      image:
        "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80",
      duration: "11 N / 12 D",
      title: "Japan's Golden Route & Mount Fuji: Your Perfect 12-Day",
      originalPrice: 430276.0,
      price: 428276.0,
      discount: 2000,
    },
    {
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
      duration: "5 N / 6 D",
      title: "6 Days in Japan: The Perfect Tour of Tokyo",
      originalPrice: 208000.0,
      price: 205000.0,
      discount: 3000,
    },
    {
      image:
        "https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800&q=80",
      duration: "17 N / 18 D",
      title: "Discovering the Timeless Charms of Korea and Japan –",
      originalPrice: 0.0,
      price: 0.0,
      discount: 0,
    },
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(price);
  };

  const [isExpanded, setIsExpanded] = useState(false);

  const fullText =
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore ipsam amet necessitatibus, est nihil voluptatem harum! Mollitia iste officiis dolores, quam ipsam sequi quidem explicabo, vitae porro, aliquam ipsa numquam. Quisquam perspiciatis voluptatem excepturi expedita unde fugiat laborum ea accusantium velit possimus cumque eum dolores facilis fuga, ullam corrupti doloremque deserunt exercitationem debitis dolor cupiditate saepe natus necessitatibus consequatur. Consectetur itaque ipsum architecto magnam consequatur laboriosam voluptate. Magnam, nihil voluptas!";

  return (
    <div className="w-full bg-[#f0f1f0]">
      <div className="relative w-full h-80 md:h-96">
        <Image
          src="/honeymoon.jpg"
          alt="Honeymoon Trip"
          fill
          className="object-cover"
        />
      </div>
      {/* Sticky Whatsapp Button */}
      <div className="hidden md:block fixed bottom-6 right-6 z-50 cursor-pointer animate-bounce">
        <Link
          href="https://wa.me/1234567890"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/whatsapp.svg"
            alt="WhatsApp Button"
            width={50}
            height={50}
          />
        </Link>
      </div>
      <div className="max-w-7xl mx-auto p-4 md:p-6 mt-4 md:mt-8">
        <div className="bg-white rounded-lg border shadow-md p-4 md:p-6">
          <h1 className="text-2xl font-bold mb-4">About Honeymoon Trips</h1>
          <p className="text-gray-600 mb-4">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellat
            dolore distinctio modi, veniam quas exercitationem facere sed porro
            totam velit tenetur blanditiis vero ad dolorum perferendis iure quae
            accusantium assumenda! Perspiciatis facilis, a debitis temporibus
            provident facere repellat distinctio, exercitationem vitae est
            veritatis eum, doloremque reprehenderit eaque iusto explicabo nihil.
          </p>

          <p
            className={`text-gray-600 mb-4 transition-all duration-300 ${
              isExpanded ? "" : "line-clamp-3"
            }`}
          >
            {fullText}
          </p>

          {!isExpanded ? (
            <button
              onClick={() => setIsExpanded(true)}
              className="text-blue-600 cursor-pointer hover:text-blue-800 font-semibold transition"
            >
              Read More
            </button>
          ) : (
            <button
              onClick={() => setIsExpanded(false)}
              className="text-blue-600 cursor-pointer hover:text-blue-800 font-semibold transition"
            >
              Read Less
            </button>
          )}
        </div>
        <div className="mt-8">
          <h1 className="text-center text-2xl font-semibold">
            All Packages -{" "}
            <span className="text-red-500">For Honeymoon Trips</span>
          </h1>
          <div className="min-h-screen p-8">
            <div className="mx-auto max-w-7xl">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {tours.map((tour, index) => (
                  <div
                    key={index}
                    className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={tour.image}
                        alt={tour.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      {/* Community Trips Badge */}
                      <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-blue-500/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                        <Star className="h-3.5 w-3.5 fill-white" />
                        Community Trips
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      {/* Duration */}
                      <div className="mb-3 flex items-center gap-2 text-sm text-slate-600">
                        <Clock className="h-4 w-4 text-amber-500" />
                        <span className="font-medium">{tour.duration}</span>
                      </div>

                      {/* Title */}
                      <h3 className="mb-4 line-clamp-2 text-lg font-bold leading-snug text-slate-900">
                        {tour.title}
                      </h3>

                      {/* Pricing */}
                      <div className="mb-4 flex flex-wrap items-center gap-2">
                        <span className="text-2xl font-bold text-slate-900">
                          {formatPrice(tour.price)}
                        </span>
                        {tour.originalPrice > 0 && (
                          <>
                            <span className="text-sm text-slate-500 line-through">
                              {formatPrice(tour.originalPrice)}
                            </span>
                            <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-600">
                              ₹ {tour.discount} Off
                            </span>
                          </>
                        )}
                        {tour.price === 0 && (
                          <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs font-semibold text-green-600">
                            ₹ 0 Off
                          </span>
                        )}
                      </div>

                      {/* Buttons */}
                      <div className="grid grid-cols-2 gap-2">
                        <button className="rounded-lg bg-blue-500 py-2.5 font-semibold text-white transition-all hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                          View
                        </button>
                        <button className="rounded-lg bg-blue-400 py-2.5 font-semibold text-white transition-all hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2">
                          Enquiry
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div> 
      </div>
    </div>
  );
};

export default HoneymoonTrips;

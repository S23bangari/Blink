"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

/**
 * Reusable 3D Card Carousel Component (scrollable by drag/finger)
 * @param {Array} cards - [{ id, image, title }]
 */
const ThreeDCardCarousel = ({ cards }) => {
  const [current, setCurrent] = useState(1);
  const startXRef = useRef(0);
  const isDraggingRef = useRef(false);
  const scrollRef = useRef(null);

  const updateTransform = (i) => {
    const offset = i - current;
    const absOffset = Math.abs(offset);

    const translateX = `${offset * 120}px`;
    const scale = 1 - absOffset * 0.1;
    const rotateY = `${offset * -30}deg`;
    const opacity = absOffset > 2 ? 0 : 1;
    const zIndex = -absOffset;

    return {
      transform: `translateX(${translateX}) scale(${scale}) rotateY(${rotateY})`,
      zIndex,
      opacity,
      transition: isDraggingRef.current
        ? "none"
        : "transform 0.6s ease, opacity 0.6s ease",
    };
  };

  const handleDragStart = (e) => {
    isDraggingRef.current = true;
    startXRef.current = e.pageX || e.touches[0].pageX;
  };

  const handleDragMove = (e) => {
    if (!isDraggingRef.current) return;
    const x = e.pageX || e.touches[0].pageX;
    const diff = x - startXRef.current;

    // Move threshold
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setCurrent((prev) => (prev - 1 + cards.length) % cards.length);
      } else {
        setCurrent((prev) => (prev + 1) % cards.length);
      }
      isDraggingRef.current = false;
    }
  };

  const handleDragEnd = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      ref={scrollRef}
      onMouseDown={handleDragStart}
      onMouseMove={handleDragMove}
      onMouseUp={handleDragEnd}
      onMouseLeave={handleDragEnd}
      onTouchStart={handleDragStart}
      onTouchMove={handleDragMove}
      onTouchEnd={handleDragEnd}
      className="flex flex-col items-center justify-center h-[400px] select-none cursor-grab active:cursor-grabbing"
    >
      {/* Carousel Container */}
      <div
        className="relative w-[320px] h-[280px] flex items-center justify-center"
        style={{ perspective: "1000px" }}
      >
        {cards.map((card, i) => {
          // Handle both array and string image formats
          const imageUrl = Array.isArray(card.images) ? card.images[0] : Array.isArray(card.image) ? card.image[0] : card.image;
          
          // Skip if no valid image
          if (!imageUrl) return null;
          
          // Get title from name or destination or title property
          const title =  (typeof card.destination === "string" ? card.destination : card.destination?.name) || card.name;
          
          // Determine the href based on card type
          // Packages have a destination object and slug - go to [destinationType]/[destination.slug]/[slug]
          // Destinations only have category and slug - go to [category]/[slug]
          const isPackage = card.destination && typeof card.destination === "object" && card.destination._id;
          const href = isPackage
            ? `/${card.destinationType}/${card.destination.slug}/${card.slug}`
            : `/${card.category}/${card.slug}`;
          
          return (
            <Link
              key={card.id || card._id}
              href={href}
              className="absolute w-[220px] h-[260px] bg-white rounded-2xl shadow-lg text-center transition-all duration-500"
              style={updateTransform(i)}
            >
              <div className="relative w-full h-[70%] overflow-hidden rounded-t-2xl">
                <Image
                  src={imageUrl}
                  alt={title || "Card image"}
                  fill
                  className="object-cover rounded-t-2xl"
                  draggable="false"
                />
              </div>
              <h3 className="capitalize text-gray-800 font-semibold text-lg py-3">
                {title}
              </h3>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default ThreeDCardCarousel;

"use client";
import React from "react";
import { LayoutGrid } from "@/components/ui/layout-grid";

export function LayoutGridDemo() {
  return (
    <div className="h-screen py-2 w-full">
      <LayoutGrid cards={cards} />
    </div>
  );
}

const SkeletonOne = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Goa
      </p>
      <p className="font-normal text-base text-white"></p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Goa, India's beach paradise, is renowned for its golden sands, vibrant
        nightlife, and Portuguese heritage. From the bustling beaches of Baga and
        Calangute to the serene shores of Palolem, Goa offers a perfect blend of
        relaxation and adventure.
      </p>
    </div>
  );
};

const SkeletonTwo = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
       Kerala
      </p>
      <p className="font-normal text-base text-white"></p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Kerala, known as "God's Own Country," is a tropical paradise in southern
        India. With its palm-fringed beaches, tranquil backwaters, and lush hill
        stations, Kerala offers a perfect blend of natural beauty and cultural
        richness.
      </p>
    </div>
  );
};

const SkeletonThree = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Dubai
      </p>
      <p className="font-normal text-base text-white"></p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Dubai is a city of superlatives, where futuristic architecture meets
        desert mystique. From the towering Burj Khalifa to the luxurious Palm
        Jumeirah, Dubai offers a blend of opulence, adventure, and cultural
        experiences that captivate every traveler.
      </p>
    </div>
  );
};

const SkeletonFour = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Thailand 
      </p>
      <p className="font-normal text-base text-white"></p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Thailand is a country of vibrant culture, rich history, and stunning landscapes. From the bustling streets of Bangkok to the tranquil beaches of Phuket, Thailand offers a diverse range of experiences for every traveler.
      </p>
    </div>
  );
};

const cards = [
  {
    id: 1,
    content: <SkeletonOne />,
    className: "md:col-span-2",
    thumbnail:
      "/location/goa.jpg",
  },
  {
    id: 2,
    content: <SkeletonTwo />,
    className: "col-span-1",
    thumbnail:
      "/location/kerala.jpg",
  },
  {
    id: 3,
    content: <SkeletonThree />,
    className: "col-span-1",
    thumbnail:
      "/location/dubai.jpg",
  },
  {
    id: 4,
    content: <SkeletonFour />,
    className: "md:col-span-2",
    thumbnail:
      "/location/thailand.jpg",
  },
];

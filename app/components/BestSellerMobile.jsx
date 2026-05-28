import React from 'react'
import ThreeDCardCarousel from "@/components/ThreeDCardCarousel";
import { trendingDestinations } from '@/lib/data';

const BestSellerMobile = () => {
  return (
     <main className="flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-black mb-2 mt-8">
        Best Sellers You 
      </h1>
      <ThreeDCardCarousel cards={trendingDestinations} />
    </main>
  )
}

export default BestSellerMobile
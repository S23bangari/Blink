"use client";
import React,{ useState , useEffect} from 'react'
import ThreeDCardCarousel from "@/components/ThreeDCardCarousel";
import { fetchHoneymoonTrips } from "@/lib/api";


const HoneymoonMobile = () => {
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    const loadPackages = async () => {
      const data = await fetchHoneymoonTrips();
      setPackages(data);
    };
    loadPackages();
  }, []);

  return (
     <main className="flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-black mb-2 mt-8">
        Honeymoon Packages 
      </h1>
      <ThreeDCardCarousel cards={packages} />
    </main>
  )
}

export default HoneymoonMobile
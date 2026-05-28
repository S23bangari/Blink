import React,{useState, useEffect} from 'react'
import Image from 'next/image';
import { fetchDestinations } from '@/lib/api';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Cards = () => {
    const[currentSlide, setCurrentSlide] = useState(0);
    const [destinations, setDestinations] = useState([]);

    // Fetch Destinations
    useEffect(() => {
      const loadDestinations = async () => {
        const trips = await fetchDestinations();
        setDestinations(trips);
      };
      loadDestinations();
    }, []);

    const handleNext = () => {
        setCurrentSlide((prev) => (prev === destinations.length - 1 ? 0 : prev + 1));
    };

    const handlePrev = () => {
        setCurrentSlide((prev) => (prev === 0 ? destinations.length - 1 : prev - 1));
    };

  return (
    <main className='w-full px-4 md:px-8 lg:px-20 py-2'>
        <section className='relative overflow-hidden rounded-lg max-w-md md:max-w-4xl lg:max-w-7xl mx-auto'>
            <div 
                className='flex transition-transform duration-500 '
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
                {destinations.map((trip, index) => {
                     const imageUrl = trip.images?.[0] || "/placeholder.png";
                    return (
                    <div key={index} className='min-w-full shrink-0 p-2 md:p-4 lg:p-6'>
                        <div className='border rounded-lg overflow-hidden shadow-lg'>
                            <div className='relative h-48 sm:h-64 md:h-80 lg:h-96 w-full'>
                                <Image 
                                    src={imageUrl} 
                                    alt={trip.name}
                                    fill
                                    className='object-cover'
                                />
                            </div>
                        </div>
                    </div>
                );
                })}
            </div>
            <button
                onClick={handlePrev}
                className='absolute top-1/2 left-2 md:left-4 lg:left-10 transform -translate-y-1/2 bg-white/60 hover:bg-white/80 p-2 md:p-3 rounded-full shadow-md transition z-10'
                aria-label="Previous slide"
            >
                <ChevronLeft size={20} className='md:w-6 md:h-6' />
            </button>
            <button
                onClick={handleNext}
                className='absolute top-1/2 right-2 md:right-4 lg:right-10 transform -translate-y-1/2 bg-white/60 hover:bg-white/80 p-2 md:p-3 rounded-full shadow-md transition z-10'
                aria-label="Next slide"
            >
                <ChevronRight size={20} className='md:w-6 md:h-6' />
            </button>
        </section>
    </main>
  )
}

export default Cards
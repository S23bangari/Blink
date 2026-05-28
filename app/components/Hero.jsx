"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowRight, Play, Phone, Search } from "lucide-react";
import { heroSlides } from "@/lib/data";
import Link from "next/link";
import { AnimatedTestimonialsDemo } from "@/components/SlideCards";
import Faq from "./Faq";
import Cards from "./Cards";
import Reviews from "./Reviews";
import Form from "./Form";
import WhyChooseUs from "./WhyChooseUs";
import UpcomingTripsDesktop from "./UpcomingTripsDesktop";
import UpcomingTripsMobile from "./UpcomingTripsMobile";
import HoneymoonDesktop from "./HoneymoonDesktop";
import HoneymoonMobile from "./HoneymoonMobile";
import InternationalTripsDesktop from "./InternationalTripsDesktop";
import InternationalTripsMobile from "./InternationalTripsMobile";
import DomesticTripsDesktop from "./DomesticTripsDesktop";
import DomesticTripsMobile from "./DomesticTripsMobile";
import Popular from "./Popular";
import { fetchPackages } from "@/lib/api";

const Hero = () => {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [packages, setPackages] = useState([]);
  const [search, setSearch] = useState("");

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // Fetch all packages
  useEffect(() => {
    async function loadPackages() {
      const pkgs = await fetchPackages();
      setPackages(pkgs);
    }
    loadPackages();
  }, []);

  // Search handler
  const handleSearch = () => {  
    if (search.trim() === "") return;
    router.push(`/search?q=${encodeURIComponent(search)}`);
  };



  return (
    <main className="w-full flex flex-col overflow-x-hidden ">
      {/* Hero and Stats Section */}
      <div className="w-full relative">
        {/* Carousel Wrapper */}
        <div className="w-full h-[80vh] md:h-[70vh] lg:h-[75vh] relative overflow-hidden">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              {/* Background Image */}
              <Image
                src={slide.image}
                alt={slide.destination}
                fill
                priority={index === currentSlide}
                className="object-cover"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />

              {/* Slide Content */}
              <div className="absolute inset-0 flex flex-col items-center text-center px-6 lg:px-20 gap-6">
                {/* Heading */}
                <div className="flex flex-wrap justify-center text-2xl sm:mt-5 md:mt-5 lg:mt-5 mt-10 sm:text-5xl md:text-6xl font-extrabold tracking-tight">
                  <h1 className="text-white mr-2">Travel.</h1>
                  <h1 className="text-orange-400 mr-2">Relax.</h1>
                  <h1 className="text-white">Discover.</h1>
                </div>

                {/* Sub Text */}
                <p className="text-sm sm:text-lg md:text-xl text-gray-200 max-w-2xl font-medium">
                  Enjoy seamless travel experiences with our curated CIS &
                  International tour packages.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-4 mt-2 w-full md:w-auto">
                  {/* Explore Button */}
                  <Link href="/explore-tours" className="w-full md:w-auto">
                  <button
                    className="flex items-center md:justify-center gap-2 bg-orange-500 hover:bg-orange-600 
                  text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full 
                  font-semibold transition shadow-md w-full md:w-auto"
                  >
                    Explore Tours
                    <ArrowRight size={20} />
                  </button>
                  </Link>

                  {/* Contact Button */}
                  <Link href="/contact-us" className="w-full md:w-auto">
                    <button
                      className="flex items-center md:justify-center gap-2 bg-white/80 hover:bg-white 
                      border border-orange-400 text-orange-600 px-6 sm:px-8 py-2 sm:py-3 
                      rounded-full font-semibold transition shadow w-full"
                    >
                      <Phone size={20} />
                      Contact Us
                    </button>
                  </Link>
                </div>

                {/* Search Box Container */}
                <div
                  className="bg-white/10 backdrop-blur-md p-5 h-1/3 md:h-auto sm:p-10 rounded-2xl border border-white/20 
                  mt-4 w-full max-w-5xl mx-auto"
                >
                  <div className="flex items-center relative mt-4 md:mt-0">
                    <input
                      type="text"
                      placeholder="Search for destinations, tours, packages..."
                      className=" text-white w-full px-5 py-3 rounded-full border border-gray-300
                    focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm sm:text-base"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleSearch();
                        }
                      }}
                    />
                    <Search
                      size={30}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                    />
                  </div>

                  {/* Popular Links */}
                  <div className="mt-12 md:mt-8 space-y-2 space-x-2 flex flex-wrap justify-center items-center gap-2 text-white text-sm">
                    <span className="font-semibold text-gray-200">
                      POPULAR:
                    </span>

                    <Link
                      href="/international/Europe"
                      className="hover:text-orange-300 transition"
                    >
                      <span className="bg-white/80 text-orange-500 px-3 py-1 rounded-full border ">
                        Europe
                      </span>
                    </Link>

                    <Link
                      href="/domestic/goa"
                      className="hover:text-orange-300 transition"
                    >
                      <span className="bg-white/80 text-orange-500 px-3 py-1 rounded-full border ">
                        Goa
                      </span>
                    </Link>

                    <Link
                      href="/domestic/uttarakhand"
                      className="hover:text-orange-300 transition"
                    >
                      <span className="bg-white/80 text-orange-500 px-3 py-1 rounded-full border ">
                        Uttarakhand
                      </span>
                    </Link>

                    <Link
                      href="/international/bali"
                      className="hover:text-orange-300 transition"
                    >
                      <span className="bg-white/80 text-orange-500 px-3 py-1 rounded-full border ">
                        Bali
                      </span>
                    </Link>

                    <Link
                      href="/international/russia"
                      className="hover:text-orange-300 transition"
                    >
                      <span className="bg-white/80 text-orange-500 px-3 py-1 rounded-full border ">
                        Russia
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Whatsapp Button */}
      <div className="hidden md:block fixed bottom-6 right-6 z-50 cursor-pointer animate-bounce">
        <Link
          href="https://wa.me/9311957339"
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

      {/* Upcoming Trips */}
      <div className="hidden sm:block">
        <UpcomingTripsDesktop />
      </div>
      <div className="sm:hidden">
        <UpcomingTripsMobile />
      </div>

      {/* Cards */}
      <Cards />

      {/*Popular */}
      <Popular packages={packages} />

      {/* Honeymoon Section */}
      <div className="hidden sm:block">
        <HoneymoonDesktop />
      </div>
      <div className="sm:hidden">
        <HoneymoonMobile />
      </div>

      {/* ALL International Trip  Section */}
      <div className="hidden sm:block">
        <InternationalTripsDesktop />
      </div>
      <div className="sm:hidden">
        <InternationalTripsMobile />
      </div>

      {/* All Domestic Trips Section */}
      <div className="hidden sm:block">
        <DomesticTripsDesktop />
      </div>
      <div className="sm:hidden">
        <DomesticTripsMobile />
      </div>

      {/* Discover World Section */}
      <div className="mt-4 mb-12 px-4 md:px-20">
        <h1 className="text-2xl md:text-3xl font-bold text-center text-black">
          Discover the World with Us
        </h1>
        <AnimatedTestimonialsDemo />
      </div>

      {/*why choose us section */}
      <WhyChooseUs />

      {/* How it works Section */}
      <div className="mt-10 mb-12 px-4 md:px-20">
        <div className="max-w-7xl mx-auto">
          {/* Main Container */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8 lg:p-12 shadow-xl">
            {/* Left Section - Text Content */}
            <div className="flex flex-col lg:w-2/5 text-center lg:text-left">
              <span className="inline-block bg-orange-100 text-green-600 text-sm font-semibold px-4 py-1 rounded-full mb-4 self-center lg:self-start">
                How it works
              </span>

              <h2 className="text-md md:text-lg font-semibold text-green-600 mb-2">
                Customize & Book
              </h2>

              <h1 className="text-2xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-2">
                Amazing
              </h1>
              <h1 className="text-2xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
                Holiday Packages
              </h1>

              <p className="text-lg text-gray-700 mb-6">
                in{" "}
                <span className="font-bold text-green-600">3 Simple Steps</span>
              </p>

              {/* Watch Video Button */}
              <button
                className="
    flex items-center gap-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold 
    px-6 py-2 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl 
    self-center lg:self-start group
    sm:px-6 sm:py-3         
    md:px-4 md:py-2.5                 
    text-sm sm:text-base        
  "
              >
                <div
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center 
                  sm:w-8 sm:h-8 w-7 h-7"
                >
                  <Play
                    className="text-blue-500 fill-blue-500 ml-0.5"
                    size={14} /* smaller icon on mobile */
                  />
                </div>

                <span className="sm:text-base text-sm">Watch Video</span>
              </button>
            </div>

            {/* Right Section - Steps */}
            <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8 lg:w-3/5">
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 flex-1 w-full max-w-xs h-full">
                <div className="w-24 h-24 mb-4 bg-green-50 rounded-2xl flex items-center justify-center">
                  <Image
                    src="/how-it-works/select-package.png"
                    alt="Select Package"
                    width={60}
                    height={60}
                    className="object-contain"
                  />
                </div>
                <div className="w-10 h-10 bg-green-600 text-white font-bold rounded-full flex items-center justify-center mb-3 text-lg">
                  1
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Select Your Package
                </h3>
                <p className="text-sm text-gray-600">
                  Tell us your preferences
                </p>
              </div>

              {/* Arrow */}
              <div className="hidden lg:block">
                <ArrowRight
                  size={32}
                  className="text-green-600"
                  strokeWidth={2.5}
                />
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center text-center bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 flex-1 w-full max-w-xs h-full">
                <div className="w-24 h-24 mb-4 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <Image
                    src="/how-it-works/multiple.png"
                    alt="Multiple Quotes"
                    width={60}
                    height={60}
                    className="object-contain"
                  />
                </div>
                <div className="w-10 h-10 bg-green-600 text-white font-bold rounded-full flex items-center justify-center mb-3 text-lg">
                  2
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Get Multiple Free Quotes
                </h3>
                <p className="text-sm text-gray-600">
                  From verified travel experts
                </p>
              </div>

              {/* Arrow */}
              <div className="hidden lg:block">
                <ArrowRight
                  size={32}
                  className="text-green-600"
                  strokeWidth={2.5}
                />
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center text-center bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 flex-1 w-full max-w-xs h-full">
                <div className="w-24 h-24 mb-4 bg-purple-50 rounded-2xl flex items-center justify-center">
                  <Image
                    src="/how-it-works/book.png"
                    alt="Book Package"
                    width={60}
                    height={60}
                    className="object-contain"
                  />
                </div>
                <div className="w-10 h-10 bg-green-600 text-white font-bold rounded-full flex items-center justify-center mb-3 text-lg">
                  3
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Customize & Book
                </h3>
                <p className="text-sm text-gray-600">
                  Perfect holiday experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <Reviews />

      {/* Form */}
      <Form />

      {/* FAQ */}
      <Faq />

      {/* TOP CTA SECTION */}
      <div className="px-4 py-10 sm:px-6 lg:px-10">
        <div
          className="
          bg-white rounded-3xl shadow-2xl 
          flex flex-col md:flex-row items-center justify-between 
          gap-6 p-10"
        >
          {/* Left Text */}
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-bold">HEARD</h1>
            <div className="flex items-center justify-center md:justify-start">
              <h1 className="text-3xl font-bold">ENOUGH?</h1>
              <ArrowRight className="ml-2" />
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h1
              className="
              text-4xl sm:text-5xl md:text-6xl lg:text-7xl 
              font-bold underline underline-offset-8 decoration-green-600
            "
            >
              Contact Us
            </h1>
          </div>

          {/* Button */}
          <div className="rounded-full p-4 md:p-6 bg-green-600 cursor-pointer hover:bg-green-700 transition">
            <Link href="/contact-us">
              {" "}
              <ArrowRight className="text-white" size={32} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Hero;

import Image from "next/image";
import React from "react";

const ContactUs = () => {
  return (
    <div className="w-full bg-white">
      <div className="relative w-full h-80 md:h-96">
        <Image
          src="/terms-and-conditions.jpg"
          alt="Terms and Conditions"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <h1 className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-white text-center drop-shadow-lg">
          Contact Us
        </h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="w-full flex flex-col md:flex-row items-stretch gap-0">
          {/* Left Section - Tour Manager */}
          <div className="w-full md:w-1/3 bg-gray-200 px-6 md:px-8 py-12 md:py-20 flex flex-col justify-center">
            <h1 className="text-2xl md:text-3xl font-bold mb-6">
              The Kan Holidays Tour Manager
            </h1>
            <ul className="list-disc list-inside space-y-3 text-gray-700">
              <li className="text-sm md:text-base">With you all throughout the tour</li>
              <li className="text-sm md:text-base">Your on-tour photography specialist</li>
              <li className="text-sm md:text-base">Your Sightseeing information specialist</li>
              <li className="text-sm md:text-base">You enjoy while we handle everything else</li>
            </ul>
          </div>

          {/* Center Section - Contact Info */}
          <div className="w-full md:w-1/3 bg-blue-500 px-6 md:px-8 py-12 md:py-20 text-white flex flex-col justify-center">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
              Reach Us
            </h2>
            
            <div className="space-y-6">
              {/* Address */}
              <div>
                <p className="font-semibold text-base md:text-lg mb-2">Address:</p>
                <p className="text-sm md:text-base leading-relaxed">
                  TOWER-B, 633, Bhutani Alphathum, Sector 90, Noida, Uttar Pradesh, Uttar Pradesh 201305
                </p>
              </div>
              
              <div className="border-t border-blue-400"></div>
              
              {/* Phone */}
              <div>
                <p className="font-semibold text-base md:text-lg mb-2">Phone No:</p>
                <p className="text-sm md:text-base">+91 9311957339</p>
              </div>
              
              <div className="border-t border-blue-400"></div>
              
              {/* Email */}
              <div>
                <p className="font-semibold text-base md:text-lg mb-2">Mail Id:</p>
                <p className="text-sm md:text-base">Info@kanholidays.com</p>
              </div>
            </div>
          </div>

          {/* Right Section - Tagline */}
          <div className="w-full md:w-1/3 bg-gray-200 px-6 md:px-8 py-12 md:py-20 flex items-center justify-center">
            <h1 className="text-2xl md:text-3xl font-bold text-center leading-relaxed">
              Jahan dil chahe, <br /> wahan tak hum le jaayein
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

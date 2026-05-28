"use client";
import Link from "next/link";
import React from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowRight,
} from "lucide-react";
import {
  internationalTrips,
  domesticTrips,
  quickLinks,
} from "@/lib/data";
import Image from "next/image";

const Footer = () => {
  let currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 w-full bg-white text-black">
      

      {/* ======================= LINKS SECTION ======================= */}
      <div className="shadow-2xl bg-orange-200 mt-10 py-12 px-6 lg:px-16 ">
        <div className="
          grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
          gap-10 max-w-7xl mx-auto
        ">
          
          {/* Logo */}
          <div>
            <Image
              src="/logo/kaan.png"
              alt="Kan Holidays"
              width={150}
              height={150}
              className="mx-auto sm:mx-0"
            />
            <p className="mt-4 text-sm text-gray-800 font-bold">
              Making your travel dreams come true.
            </p>
          </div>

          {/* Domestic Trips */}
          <div>
            <h3 className="font-semibold text-xl mb-3">Domestic Trips</h3>
            {domesticTrips.map((link) => (
              <Link
                key={link.title}
                href={link.url}
                className="block text-sm text-gray-800 hover:text-green-700 hover:underline mb-2"
              >
                {link.title}
              </Link>
            ))}
          </div>

          {/* International Trips */}
          <div>
            <h3 className="font-semibold text-xl mb-3">International Trips</h3>
            {internationalTrips.map((link) => (
              <Link
                key={link.title}
                href={link.url}
                className="block text-sm text-gray-800 hover:text-green-700 hover:underline mb-2"
              >
                {link.title}
              </Link>
            ))}
          </div>

          {/* Quick Links + Social */}
          <div>
            <h3 className="font-semibold text-xl mb-3">Quick Links</h3>
            {quickLinks.map((link) => (
              <Link
                key={link.title}
                href={link.url}
                className="block text-sm text-gray-800 hover:text-green-700 hover:underline mb-2"
              >
                {link.title}
              </Link>
            ))}

            {/* Social Icons */}
            <h3 className="font-semibold text-lg mt-6 mb-2">Follow Us</h3>
            <div className="flex gap-4">
              <Link href="#" target="_blank">
                <Facebook className="text-black hover:text-blue-600 transition" />
              </Link>
              <Link href="#" target="_blank">
                <Twitter className="text-black hover:text-blue-400 transition" />
              </Link>
              <Link href="#" target="_blank">
                <Instagram className="text-black hover:text-pink-600 transition" />
              </Link>
              <Link href="#" target="_blank">
                <Linkedin className="text-black hover:text-blue-700 transition" />
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* ======================= COPYRIGHT ======================= */}
      <div className="bg-black text-white py-4 text-center text-sm">
        © {currentYear} Kan Holidays. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;

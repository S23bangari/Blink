"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  X,
  Home,
  MapPin,
  Grid3x3,
  Mail,
  Menu,
  ChevronDown,
} from "lucide-react";

import {
  fetchInternationalTrips,
  fetchDomesticTrips,
  fetchHoneymoonTrips,
} from "@/lib/api";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [openDropdown, setOpenDropdown] = useState(null);
  const [internationalData, setInternationalData] = useState(null);
  const [domesticData, setDomesticData] = useState(null);
  const [honeymoonData, setHoneymoonData] = useState(null);

  const toggleMenu = () => setIsOpen((s) => !s);

  const handleDropdownToggle = (dropdown) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };

  const loadData = async () => {
    try {
      const intlData = await fetchInternationalTrips();
      const domData = await fetchDomesticTrips();
      const honeData = await fetchHoneymoonTrips();

      setInternationalData(intlData);
      setDomesticData(domData);
      setHoneymoonData(honeData);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      <nav className="w-full sticky top-0 z-[999]">
        {/* Announcement bar */}
        <div className="hidden md:block w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white text-xs md:text-sm font-medium py-2 md:py-3 px-4 md:px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 md:gap-0">
            {/* Contact Info */}
            <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6">
              <div className="flex items-center gap-2 hover:text-orange-100 transition">
                <Phone size={16} />
                <Link
                  href="tel:+919311957339"
                  className="hover:text-orange-100 transition"
                >
                  +91 9311957339
                </Link>
              </div>
              <Link
                href="mailto:Info@kanholidays.com"
                className="flex items-center gap-2 hover:text-orange-100 transition"
              >
                <Mail size={16} />
                Info@kanholidays.com
              </Link>
            </div>

            {/* Links */}
            <div className="flex items-center gap-4 md:gap-6">
              <Link
                href="/visa"
                className="hover:text-orange-100 transition font-semibold"
              >
                Visa
              </Link>
              <Link
                href="/blogs"
                className="hover:text-orange-100 transition font-semibold"
              >
                Blogs
              </Link>
            </div>
          </div>
        </div>

        {/* Main nav */}
        <div className="w-full bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex items-center justify-between h-18">
            {/* Left: Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <Image
                src="/logo/kaan.png"
                alt="Capture a Trip"
                width={70}
                height={70}
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {/* International Trips */}
              <div
                className="relative"
                onMouseEnter={() => handleDropdownToggle("international")}
                onMouseLeave={() => handleDropdownToggle(null)}
              >
                <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-700 hover:text-orange-600 transition">
                  International Trips
                  <ChevronDown size={16} />
                </button>
                {openDropdown === "international" && (
                  <div className="absolute top-full left-0 mt-2 w-[500px] bg-white rounded-lg shadow-xl border border-gray-200 p-6 z-50">
                    <div className="grid grid-cols-2 gap-3">
                      {internationalData &&
                        internationalData.map((trip, index) => (
                          <Link
                            key={trip.id || index}
                            href={`/international/${trip.slug}`}
                            className="p-2 hover:bg-gray-50 rounded-md transition"
                          >
                            <div className="text-sm font-medium text-gray-900 capitalize">
                              {trip.name}
                            </div>
                          </Link>
                        ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Domestic Trips */}
              <div
                className="relative"
                onMouseEnter={() => handleDropdownToggle("domestic")}
                onMouseLeave={() => handleDropdownToggle(null)}
              >
                <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-700 hover:text-orange-600 transition">
                  Domestic Trips
                  <ChevronDown size={16} />
                </button>
                {openDropdown === "domestic" && (
                  <div className="absolute top-full left-0 mt-2 w-[500px] bg-white rounded-lg shadow-xl border border-gray-200 p-6 z-50">
                    <div className="grid grid-cols-2 gap-3">
                      {domesticData &&
                        domesticData.map((trip, index) => (
                          <Link
                            key={trip.id || index}
                            href={`/domestic/${trip.slug}`}
                            className="p-2 hover:bg-gray-50 rounded-md transition"
                          >
                            <div className="text-sm font-medium text-gray-900 capitalize">
                              {trip.name}
                            </div>
                          </Link>
                        ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Honeymoon Packages */}
              <div
                className="relative"
                onMouseEnter={() => handleDropdownToggle("honeymoon")}
                onMouseLeave={() => handleDropdownToggle(null)}
              >
                <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-700 hover:text-orange-600 transition">
                  Honeymoon Packages
                  <ChevronDown size={16} />
                </button>
                {openDropdown === "honeymoon" && (
                  <div className="absolute top-full left-0 mt-2 w-[400px] bg-white rounded-lg shadow-xl border border-gray-200 p-6 z-50">
                    <div className="grid grid-cols-2 gap-3">
                      <Link
                        href="/international/maldives"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Maldives
                        </div>
                      </Link>
                      <Link
                        href="/international/bali"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Bali
                        </div>
                      </Link>
                      <Link
                        href="/international/thailand"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Thailand
                        </div>
                      </Link>
                      <Link
                        href="/international/dubai"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Dubai
                        </div>
                      </Link>
                      <Link
                        href="/international/greece"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Greece
                        </div>
                      </Link>
                      <Link
                        href="/international/france"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          France
                        </div>
                      </Link>
                      <Link
                        href="/international/mauritius"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Mauritius
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Domestic Honeymoon */}
              <div
                className="relative"
                onMouseEnter={() => handleDropdownToggle("domestic-honeymoon")}
                onMouseLeave={() => handleDropdownToggle(null)}
              >
                <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-700 hover:text-orange-600 transition">
                  Domestic Honeymoon
                  <ChevronDown size={16} />
                </button>
                {openDropdown === "domestic-honeymoon" && (
                  <div className="absolute top-full left-0 mt-2 w-[400px] bg-white rounded-lg shadow-xl border border-gray-200 p-6 z-50">
                    <div className="grid grid-cols-2 gap-3">
                      <Link
                        href="/domestic/Rajasthan"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Rajasthan
                        </div>
                      </Link>
                      <Link
                        href="/domestic/himachal-pradesh"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Himachal Pradesh
                        </div>
                      </Link>
                      <Link
                        href="/domestic/kerala"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Kerala
                        </div>
                      </Link>
                      <Link
                        href="/domestic/goa"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Goa
                        </div>
                      </Link>
                      <Link
                        href="/domestic/coorg"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Coorg
                        </div>
                      </Link>
                      <Link
                        href="/domestic/andaman-islands"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Andaman Islands
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Experience */}
              <div
                className="relative"
                onMouseEnter={() => handleDropdownToggle("experience")}
                onMouseLeave={() => handleDropdownToggle(null)}
              >
                <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-700 hover:text-orange-600 transition">
                  Experience
                  <ChevronDown size={16} />
                </button>
                {openDropdown === "experience" && (
                  <div className="absolute top-full left-0 mt-2 w-[400px] bg-white rounded-lg shadow-xl border border-gray-200 p-6 z-50">
                    <div className="grid grid-cols-2 gap-3">
                      <Link
                        href="/experience/island"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Island
                        </div>
                      </Link>
                      <Link
                        href="/experience/family"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Family
                        </div>
                      </Link>
                      <Link
                        href="/experience/romantic"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Romantic
                        </div>
                      </Link>
                      <Link
                        href="/experience/nature"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Nature
                        </div>
                      </Link>
                      <Link
                        href="/experience/adventure"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Adventure
                        </div>
                      </Link>
                      <Link
                        href="/experience/beach"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Beach
                        </div>
                      </Link>
                      <Link
                        href="/experience/hillStation"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Hill Station
                        </div>
                      </Link>
                      <Link
                        href="/experience/wildlife"
                        className="p-2 hover:bg-gray-50 rounded-md transition"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          Wildlife
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Hamburger */}
            <div className="flex items-center gap-4 shrink-0">
              <button
                onClick={toggleMenu}
                className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <Menu size={24} className="text-gray-900" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE BOTTOM NAVIGATION */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-gray-900 border-t border-gray-700 pb-safe">
        <div className="grid grid-cols-4 h-16">
          <Link
            href="/"
            onClick={() => setActiveTab("home")}
            className={`flex flex-col items-center justify-center gap-1 transition-colors ${
              activeTab === "home"
                ? "text-white"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            <Home size={24} />
            <span className="text-xs font-medium">Home</span>
          </Link>

          <button
            onClick={() => {
              setActiveTab("explore");
              toggleMenu();
            }}
            className={`flex flex-col items-center justify-center gap-1 transition-colors ${
              activeTab === "explore"
                ? "text-white"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            <MapPin size={24} />
            <span className="text-xs font-medium">Explore</span>
          </button>

          <button
            onClick={() => setActiveTab("search")}
            className={`flex flex-col items-center justify-center gap-1 transition-colors ${
              activeTab === "search"
                ? "text-white"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            <Grid3x3 size={24} />
            <span className="text-xs font-medium">Search</span>
          </button>

          <Link
            href="/contact-us"
            onClick={() => setActiveTab("contact")}
            className={`flex flex-col items-center justify-center gap-1 transition-colors ${
              activeTab === "contact"
                ? "text-white"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            <Mail size={24} />
            <span className="text-xs font-medium">Contact</span>
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <>
          <div
            className="md:hidden fixed inset-0  bg-opacity-50 z-40"
            onClick={toggleMenu}
          />
          <div className="md:hidden fixed bottom-16 left-0 right-0 bg-white z-50 max-h-[70vh] overflow-y-auto rounded-t-3xl shadow-2xl">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Explore Destinations
                </h2>
                <button
                  onClick={toggleMenu}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  International Trips
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/international/europe"
                    className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
                    onClick={toggleMenu}
                  >
                    <span className="font-medium text-gray-900">Europe</span>
                  </Link>
                  <Link
                    href="/international/vietnam"
                    className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
                    onClick={toggleMenu}
                  >
                    <span className="font-medium text-gray-900">Vietnam</span>
                  </Link>
                  <Link
                    href="/international/thailand"
                    className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
                    onClick={toggleMenu}
                  >
                    <span className="font-medium text-gray-900">Thailand</span>
                  </Link>
                  <Link
                    href="/international/bali"
                    className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
                    onClick={toggleMenu}
                  >
                    <span className="font-medium text-gray-900">Bali</span>
                  </Link>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Domestic Trips
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/domestic/ladakh"
                    className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
                    onClick={toggleMenu}
                  >
                    <span className="font-medium text-gray-900">Ladakh</span>
                  </Link>
                  <Link
                    href="/domestic/kashmir"
                    className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
                    onClick={toggleMenu}
                  >
                    <span className="font-medium text-gray-900">Kashmir</span>
                  </Link>
                  <Link
                    href="/domestic/meghalaya"
                    className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
                    onClick={toggleMenu}
                  >
                    <span className="font-medium text-gray-900">Meghalaya</span>
                  </Link>
                  <Link
                    href="/domestic/kerala"
                    className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
                    onClick={toggleMenu}
                  >
                    <span className="font-medium text-gray-900">Kerala</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <style jsx global>{`
        @media (max-width: 768px) {
          body {
            padding-bottom: 4rem;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;

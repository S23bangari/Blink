"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import {
  ArrowRight,
  Clock,
  MapPin,
  Backpack,
  Map,
  Motorbike,
  ChevronDown,
  CircleCheckBig,
  CircleX,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { createQuery } from "@/lib/api";

// Fetch a single package by slug
async function fetchPackageBySlug(slug) {
  try {
    const res = await fetch(`/api/admin/packages/slug/${slug}`, {
      cache: "no-store",
    });

    if (!res.ok) return null;

    return await res.json();
  } catch (err) {
    return null;
  }
}

export default function TripDetailsPage() {
  const params = useParams();
  const { slug } = params;

  const [isActive, setIsActive] = useState("overview");
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Validation functions
  const validateName = (name) => {
    if (!name.trim()) return "Name is required";
    if (name.trim().length < 2) return "Name must be at least 2 characters";
    return "";
  };

  const validateEmail = (email) => {
    if (!email.trim()) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "Please enter a valid email";
    return "";
  };

  const validatePhone = (phone) => {
    if (!phone.trim()) return "Phone number is required";
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone.replace(/\s|-/g, ""))) return "Please enter a valid 10-digit phone number";
    return "";
  };

  const validateMessage = (message) => {
    if (!message.trim()) return "Message is required";
    if (message.trim().length < 10)
      return "Message must be at least 10 characters";
    return "";
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Handle blur
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
    // Validate field on blur
    let error = "";
    switch (name) {
      case "name":
        error = validateName(formData.name);
        break;
      case "email":
        error = validateEmail(formData.email);
        break;
      case "phone":
        error = validatePhone(formData.phone);
        break;
      case "message":
        error = validateMessage(formData.message);
        break;
      default:
        break;
    }
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  // Refs
  const overviewRef = React.useRef(null);
  const itineraryRef = React.useRef(null);
  const inclusionsRef = React.useRef(null);
  const thingsToPackRef = React.useRef(null);

  useEffect(() => {
    async function load() {
      const data = await fetchPackageBySlug(slug);
      if (!data) {
        toast.error("Trip not found");
      }
      setTrip(data);
      setLoading(false);
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        <Button disabled size="sm">
          <Spinner /> Loading...
        </Button>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Trip not found
      </div>
    );
  }

  // Add , in price
  const addCommasToPrice = (price) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation Form
    const { name, email, phone, message } = formData;
    const nameError = validateName(name);
    const emailError = validateEmail(email);
    const phoneError = validatePhone(phone);
    const messageError = validateMessage(message);

    const newErrors = {
      name: nameError,
      email: emailError,
      phone: phoneError,
      message: messageError,
    };
    setErrors(newErrors);
    setTouched({
      name: true,
      email: true,
      phone: true,
      message: true,
    });

    if (nameError || emailError || phoneError || messageError) {
      toast.error("Please fill in all fields correctly.");
      return;
    }

    try {
      const result = await createQuery({
        name,
        email,
        phone,
        message,
        trip: trip.name,
      });

      if (result.ok) {
        toast.success("Query sent successfully!");
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
        setErrors({});
        setTouched({});
      } else {
        toast.error(
          result.data.message || "Failed to send query. Please try again."
        );
      }
    } catch (error) {
      toast.error("Failed to send query. Please try again later.");
      console.error("Error submitting query:", error);
    }
  };
  return (
    <div className="px-4 sm:px-6 md:px-20 py-10">
      {/* ---------- Image Gallery ---------- */}
      <div className="max-w-6xl mx-auto rounded-3xl shadow-lg overflow-hidden mb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {/* Left Large Image */}
          <div className="relative md:col-span-2 h-[300px] sm:h-[400px] md:h-[500px] rounded-3xl overflow-hidden">
            <Image
              src={trip.images[0]}
              alt={trip.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Right 4 Images */}
          <div className="grid grid-cols-2 grid-rows-2 gap-2 sm:gap-4 h-[300px] sm:h-[400px] md:h-[500px]">
            {trip.images.slice(1, 5).map((img, i) => (
              <div key={i} className="relative rounded-3xl overflow-hidden">
                <Image
                  src={img}
                  alt={`${trip.name} ${i}`}
                  fill
                  className="object-cover"
                />
                {i === 3 && (
                  <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-white">
                    <ArrowRight size={36} className="mb-2" />
                    <p className="text-lg font-semibold">See All</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Destination Info & Sidebar ---------- */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-4 rounded-3xl">
        {/* -------- Left Content -------- */}
        <div className="relative w-full md:w-2/3">
          {/* Main Info */}
          <div className="p-4 border border-zinc-400 rounded-lg">
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              {trip.name}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-8 text-sm md:text-base mt-6">
              <div className="flex items-center gap-2">
                <Clock size={30} />
                <div>
                  <span className="block text-gray-500">Trip Duration</span>
                  <span className="font-bold text-xl">{trip.duration}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={30} />
                <div>
                  <span className="block text-gray-500">Destination</span>
                  <span className="capitalize  font-bold text-xl">
                    {trip.destination?.name}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Backpack size={30} />
                <div>
                  <span className="block text-gray-500">Package Type</span>
                  <span className="capitalize font-bold text-xl">
                    {trip.packageType.join(", ")}
                  </span>
                </div>
              </div>
            </div>
            <div className="w-full h-0.5 bg-gray-300 mt-6" />

            <div className="flex items-center justify-between mt-4 text-sm sm:text-base">
              <div className="flex items-center">
                <Map size={20} className="inline-block mr-3" />
                <span className="font-semibold text-gray-700">Exploration</span>
              </div>
              <div className="flex items-center">
                <Motorbike size={20} className="inline-block mr-3" />
                <span className="font-semibold text-gray-700">Adventure</span>
              </div>
            </div>
          </div>

          {/* -------- Tabs Section -------- */}
          <div className="sticky top-28 sm:top-27 z-40 bg-white border-b border-gray-200 shadow-sm mt-6">
            <div className="flex flex-wrap justify-between gap-3 sm:gap-0 px-2 sm:px-4 md:px-6 py-3">
              {[
                { id: "overview", label: "Overview" },
                { id: "itinerary", label: "Itinerary" },
                { id: "inclusions", label: "Inclusions" },
                { id: "things-to-pack", label: "Things To Pack" },
              ].map((tab) => (
                <h1
                  key={tab.id}
                  onClick={() => {
                    setIsActive(tab.id);
                    const refs = {
                      overview: overviewRef,
                      itinerary: itineraryRef,
                      inclusions: inclusionsRef,
                      "things-to-pack": thingsToPackRef,
                    };
                    const target = refs[tab.id];
                    if (target?.current) {
                      const offset = -140;
                      const y =
                        target.current.getBoundingClientRect().top +
                        window.scrollY +
                        offset;
                      window.scrollTo({ top: y, behavior: "smooth" });
                    }
                  }}
                  className={`text-base sm:text-lg md:text-xl font-semibold cursor-pointer pb-2 transition-all ${
                    isActive === tab.id
                      ? "border-b-2 border-blue-700 text-blue-700"
                      : "text-gray-700 hover:text-blue-700"
                  }`}
                >
                  {tab.label}
                </h1>
              ))}
            </div>
          </div>

          {/* -------- Overview Section -------- */}
          <div
            ref={overviewRef}
            className="p-4 border border-zinc-400 border-solid rounded-lg mb-10"
          >
            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
              Overview
            </h1>

            <div className="w-full h-0.5 bg-gray-300 mt-4" />

            <div className="flex flex-col gap-2 mt-4">
              <h1 className="text-lg sm:text-xl font-semibold">
                About {trip.name}
              </h1>
              <p
                className={`text-gray-800 font-medium transition-all duration-300 ease-in-out ${
                  isExpanded ? "line-clamp-none" : "line-clamp-2"
                }`}
              >
                {trip.description}
              </p>
              <span
                onClick={() => setIsExpanded(!isExpanded)}
                className="cursor-pointer text-center font-semibold text-blue-600 hover:text-blue-800 transition-colors"
              >
                {isExpanded ? "View Less" : "View More"}
              </span>
            </div>
          </div>

          {/* -------- Itinerary Section -------- */}
          <div
            ref={itineraryRef}
            className="p-4 border border-zinc-400 border-solid rounded-lg mb-10"
          >
            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
              Itinerary
            </h1>

            <div className="w-full h-0.5 border-zinc-400 mt-4" />

            {trip.itnerary.map((item, index) => (
              <div
                key={index}
                className="flex flex-col border border-zinc-400 border-solid rounded-lg mt-4 overflow-hidden transition-all duration-300"
              >
                <div
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                  className="flex justify-between items-center gap-2 p-4 cursor-pointer hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-center gap-4">
                    <h1 className=" whitespace-nowrap border px-4 py-1.5 rounded-3xl bg-green-500 md:font-semibold text-white text-sm sm:text-base">
                      Day {index + 1}
                    </h1>

                    <h1 className="text-sm sm:text-md md:text-xl font-semibold">
                      {item.title}
                    </h1>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${
                      activeIndex === index
                        ? "rotate-180 text-green-600"
                        : "text-green-600"
                    }`}
                  />
                </div>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    activeIndex === index ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="flex gap-4 px-6 sm:px-10 py-4">
                    <span className="text-green-600 text-2xl">&bull;</span>
                    <p className="text-gray-800 font-semibold">
                      {item.activities || "No activities listed for this day."}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* -------- Inclusions Section -------- */}
          <div
            ref={inclusionsRef}
            className="p-4 border border-zinc-400 border-solid rounded-lg mb-10"
          >
            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
              Inclusions
            </h1>
            <div className="w-full h-0.5 border-zinc-400 mt-4" />
            {trip.inclusions.map((inc, i) => (
              <div key={i} className="flex items-start gap-4 mt-4">
                <CircleCheckBig className="text-green-500" />
                <p className="text-gray-800 font-semibold">{inc}</p>
              </div>
            ))}
          </div>

          {/* -------- Exclusions Section -------- */}
          <div className="p-4 border border-zinc-400 border-solid rounded-lg mb-10">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
              Exclusions
            </h1>
            <div className="w-full h-0.5 border-zinc-400 mt-4" />
            {trip.exclusions.map((ex, i) => (
              <div key={i} className="flex items-start gap-4 mt-4">
                <CircleX className="text-red-600" />
                <p className="text-gray-800 font-semibold">{ex}</p>
              </div>
            ))}
          </div>

          {/* -------- Things To Pack Section -------- */}
          <div
            ref={thingsToPackRef}
            className="p-4 border border-zinc-400 border-solid rounded-lg mb-10"
          >
            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
              Things To Pack
            </h1>
            <div className="w-full h-0.5 border-zinc-400 mt-4" />
            {trip.thingsToPack.map((item, i) => (
              <div key={i} className="flex items-start gap-4 mt-4">
                <span className="text-green-600 text-2xl">&bull;</span>
                <p className="text-gray-800 font-semibold">{item}</p>
              </div>
            ))}
          </div>

          {/* -------- FAQs Section -------- */}
          <div className="p-4 border border-zinc-400 border-solid rounded-lg mb-10">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
              FAQs
            </h1>
            <div className="w-full h-0.5 border-zinc-400 mt-4" />
            {trip.tripFaqs.map((faq, i) => (
              <div
                key={i}
                className="flex flex-col border border-zinc-400 border-solid rounded-lg mt-4 overflow-hidden transition-all duration-300"
              >
                <div
                  onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                  className="flex justify-between items-center gap-2 p-4 cursor-pointer hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-center gap-4">
                    <h1 className="text-base sm:text-lg md:text-xl font-semibold">
                      {faq.question}
                    </h1>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${
                      activeIndex === i
                        ? "rotate-180 text-green-600"
                        : "text-green-600"
                    }`}
                  />
                </div>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    activeIndex === i ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="flex gap-4 px-6 sm:px-10 py-4">
                    <span className="text-green-600 text-2xl">&bull;</span>
                    <p className="text-gray-800 font-semibold">
                      {faq.answer || "No description available for this FAQ."}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/*-------- Price Sidebar --------*/}
        <div className="w-full md:w-1/3">
          <div className="sticky top-36 md:top-40 p-4 border border-zinc-400 rounded-2xl shadow-sm bg-white">
            <h1 className="font-bold text-black text-xl mb-2">
              Starting Price
            </h1>
            <h1 className="font-bold text-black text-5xl mb-3">
              ₹{addCommasToPrice(trip.originalPrice)}
            </h1>
            <p className="text-gray-700 text-lg mb-6 leading-snug">
              Per Person on Double Sharing Occupancy
            </p>
          </div>
          {/* Form Section */}
          <div className="sticky top-90 mt-10 p-4 border border-zinc-400 rounded-2xl shadow-sm bg-white">
            <form onSubmit={handleSubmit} className="flex flex-col">
              {/* Name field */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700"
                >
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`mt-1 block w-full border rounded-md shadow-sm p-2 ${
                    touched.name && errors.name
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="eg: John Doe"
                />
                {touched.name && errors.name && (
                  <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                )}
              </div>
              {/* Email field */}
              <div className="mt-4">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`mt-1 block w-full border rounded-md shadow-sm p-2 ${
                    touched.email && errors.email
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="eg: example@example.com"
                />
                {touched.email && errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>
              {/* Mobile field */}
              <div className="mt-4">
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700"
                >
                  Mobile Number
                </label>
                <input
                  type="text"
                  name="phone"
                  id="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`mt-1 block w-full border rounded-md shadow-sm p-2 ${
                    touched.phone && errors.phone
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="eg: 9876543210"
                />
                {touched.phone && errors.phone && (
                  <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                )}
              </div>
              {/* Message field */}
              <div className="mt-4">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700"
                >
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows="4"
                  className={`resize-none h-14 mt-1 block w-full border rounded-md shadow-sm p-2 ${
                    touched.message && errors.message
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="Your message here..."
                  value={formData.message}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                ></textarea>
                {touched.message && errors.message && (
                  <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                )}
              </div>
              {/* Submit button */}
              <div className="mt-6">
                <button
                  type="submit"
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white text-lg font-semibold py-2 rounded-lg transition-all"
                >
                  Send Query Here
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

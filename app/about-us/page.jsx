"use client";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import {
  Award,
  CreditCard,
  Globe,
  Building2,
  Pizza,
  User,
  Clock,
  Shield,
} from "lucide-react";

const AboutUs = () => {
  const features = [
    {
      icon: Award,
      title: "Award Winning",
      description:
        "We've received Certificate of Excellence award from Trip clap.",
    },
    {
      icon: CreditCard,
      title: "Trusted Payments",
      description:
        "Book via our secure payment platform. Enjoy flexible payment options.",
    },
    {
      icon: Globe,
      title: "Local Experts",
      description:
        "We're a local travel agency. When you book with us, you get best price.",
    },
    {
      icon: Building2,
      title: "Premium Hotels",
      description: "We have partnered with the most higharched hotels.",
    },
    {
      icon: Pizza,
      title: "Quality Food",
      description: "We make sure that your meals are will served.",
    },
    {
      icon: User,
      title: "Expert Guides",
      description: "We have highly trained experienced.",
    },
    {
      icon: Clock,
      title: "24*7 Support",
      description: "Around-the-clock support, whenever you need it.",
    },
    {
      icon: Shield,
      title: "Transparency & Security",
      description: "Real time monitoring of all trips by ground team",
    },
  ];
  return (
    <main className="bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="relative w-full h-[400px] sm:h-[500px] overflow-hidden">
        <Image
          src="/aboutUs.jpg"
          alt="About Us Hero"
          fill
          priority
          className="object-cover brightness-75"
        />
      </section>

      {/* Intro Section */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-xl sm:text-2xl text-center font-bold mb-6 text-gray-800">
          Your Dream. Our Journey. All Seasons, All Destinations.
        </h2>
        <p className=" text-black text-xl leading-relaxed">
          Welcome to{" "}
          <span className="font-semibold text-green-600">Kan Holidays</span>,
          a modern travel company driven by one purpose :
        </p>
        <h1 className="mt-4 text-black text-xl font-bold ">
          To craft meaningful, seamless, and memorable journeys for every kind
          of traveler — anywhere in the world.
        </h1>
        <p className="mt-4 text-gray-500 text-md leading-relaxed">
          Founded in 2025, Kan Holidayswas born from a passion for travel and
          a belief that every person deserves to experience the joy of
          discovering the world — their way. Today, we're proud to be among
          India’s most trusted names in international and domestic travel,
          offering completely customized holiday packages that reflect your
          dreams, pace, and personality.
        </p>
      </section>

      {/* Sticky Whatsapp Button */}
      <div className="hidden md:block fixed bottom-6 right-6 z-50 cursor-pointer animate-bounce">
        <Link
          href="https://wa.me/1234567890"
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

      {/* What Make Us Different */}
      <section className="max-w-7xl mx-auto px-6">
        <h2 className="text-xl sm:text-2xl text-center font-bold mb-6 text-gray-800">
          What Makes Us Different
        </h2>
        <p className="text-md text-gray-500 leading-relaxed mb-4">
          While most companies offer fixed packages,{" "}
          <strong>Kan Holidays</strong> We don’t fit you into a box —{" "}
          <strong>we build the box around you</strong>
        </p>
        <p className="text-md text-gray-500 leading-relaxed mb-4">
          From <strong>romantic beach escapes</strong> and{" "}
          <strong>thrilling adventure getaways</strong> to
          <strong> luxurious family vacations</strong> and{" "}
          <strong>cultural expeditions</strong>, every trip is{" "}
          <strong>personalized and planned by experts</strong>who understand
          what travelers truly want.
        </p>
        <p className="text-md text-gray-500 leading-relaxed mb-4">
          We have a team of{" "}
          <strong>travel experts who listen carefully to your needs</strong> and
          design
          <strong>the best possible package</strong> just for you — with
          precision, passion, and a personal touch.
        </p>
      </section>

      {/* Our Mission Section  */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <h2 className="text-xl sm:text-2xl text-center font-bold mb-6 text-gray-800">
          Our Mission
        </h2>
        <p className="mt-4 text-gray-500 text-md leading-relaxed">
          To revolutionize the way people travel by making it{" "}
          <strong>
            simple, smarter, and more personal, one handcrafted journey{" "}
          </strong>
          at a time.
        </p>
      </section>

      {/* Our Vision Section */}
      <section className="max-w-7xl mx-auto px-6 mb-14">
        <h2 className="text-xl sm:text-2xl text-center font-bold mb-6 text-gray-800">
          Our Vision
        </h2>
        <p className="mt-4 text-gray-500 text-md leading-relaxed">
          To become the <strong>go-to travel companion</strong> for Indian
          explorers seeking global experiences - with{" "}
          <strong>trust, care, and world-class service</strong> at every step.
        </p>
      </section>

      {/*Box Section */}
      <section className="relative w-full bg-blue-100 rounded-3xl px-6 py-12 mx-auto my-10 max-w-7xl">
        {/* Background Image */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden">
          <Image
            src="/worldmap.jpg"
            alt="About Us Box"
            fill
            className="object-cover opacity-30"
          />
        </div>

        {/* Grid of Stats Cards */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {/* Card 1 */}
          <div className="border border-black rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-gray-900 mb-4">22 Years</h3>
            <p className="text-xl font-bold text-gray-800">Industry</p>
            <p className="text-xl font-bold text-gray-800">Experience</p>
          </div>

          {/* Card 2 */}
          <div className="border border-black rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-gray-900 mb-4">98%</h3>
            <p className="text-xl font-bold text-gray-800">Customer</p>
            <p className="text-xl font-bold text-gray-800">Retention Rate</p>
          </div>

          {/* Card 3 */}
          <div className="border border-black rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-gray-900 mb-4">8k</h3>
            <p className="text-xl font-bold text-gray-800">Tour</p>
            <p className="text-xl font-bold text-gray-800">Completed</p>
          </div>

          {/* Card 4 */}
          <div className="border border-black rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-gray-900 mb-4">14k</h3>
            <p className="text-xl font-bold text-gray-800">Happy</p>
            <p className="text-xl font-bold  text-gray-800">Travellers</p>
          </div>

          {/* Card 5 */}
          <div className="border border-black rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-gray-900">4.9</h3>
            <p className="text-xl font-bold text-gray-800 mt-2">
              Google Rating
            </p>
          </div>
          {/* Card 6 */}
          <div className="border border-black rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-gray-900">14</h3>
            <p className="text-xl font-bold text-gray-800 mt-2">Years</p>
            <p className="text-xl font-bold text-gray-800">
              Business Establishment
            </p>
          </div>

          {/* Card 7 */}
          <div className="border border-black rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-lg transition">
            <h3 className="text-3xl font-bold text-gray-900">99%</h3>
            <p className="text-sm font-semibold text-gray-800 mt-2">Visa</p>
            <p className="text-sm font-semibold text-gray-800">Success Rate</p>
          </div>
          {/* Card 8 */}
          <div className="border border-black rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-lg transition">
            <h3 className="text-3xl font-bold text-gray-900">44</h3>
            <p className="text-sm font-semibold text-gray-800 mt-2">
              Countries
            </p>
            <p className="text-sm font-semibold text-gray-800">Travelled</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 pb-8">
        <div className="flex items-center justify-center gap-5">
          <div className="bg-green-500 w-10 h-0.5" />
          <h1 className="text-red-500 text-lg">Why Kan Holidays</h1>
          <div className="bg-red-500 w-10 h-0.5" />
        </div>
        <h2 className="text-xl sm:text-2xl text-center font-bold mb-6 mt-4 text-gray-800">
          What Sets Us <span className="text-red-500 ">Apart—And Ahead</span>
        </h2>

        {/* Why Choose Us Cards */}
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <h1 className="text-4xl font-bold text-slate-900">
                Why Choose Us
              </h1>
              <p className="mt-3 text-lg text-slate-600">
                Discover the benefits of traveling with us
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  {/* Top rounded border */}
                  <div className="absolute left-0 right-0 top-0 h-8 rounded-t-3xl bg-gradient-to-r from-blue-400 to-blue-500"></div>

                  {/* Icon circle */}
                  <div className="relative z-10 -mt-4 flex justify-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <feature.icon
                        className="h-12 w-12 text-white"
                        strokeWidth={2}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="px-6 pb-8 pt-6 text-center">
                    <h3 className="mb-3 text-xl font-bold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                  </div>

                  {/* Bottom border accent */}
                  <div className="absolute bottom-0 left-4 right-4 h-1 rounded-full bg-gradient-to-r from-blue-400 to-blue-500"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutUs;

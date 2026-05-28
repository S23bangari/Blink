import Image from "next/image";
import React from "react";
import { visa } from "@/lib/data";
import Faq from "../components/Faq";

const Visa = () => {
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
          Visa Information
        </h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold text-center mb-4">
          Tourist Visa
        </h1>
        <p className="text-md text-gray-600 mb-2">
          A tourist visa is a short-term travel document that allows individuals
          to visit a foreign country for leisure, vacation, or to meet family
          and friends. It is typically issued for a limited duration, often
          ranging from a few weeks to a few months, depending on the country’s
          regulations. A tourist visa does not permit the holder to work or
          study; it is solely intended for non-business-related travel purposes.
        </p>
        <p className="text-md text-gray-600 mb-2">
          The application process for a tourist visa generally involves
          submitting a valid passport, completing an application form, and
          providing supporting documents such as travel itineraries, hotel
          bookings, proof of sufficient funds, and sometimes a letter of
          invitation. Some countries may also require travel insurance and a
          recent police clearance certificate. The visa is either stamped in the
          passport or issued electronically, depending on the country’s system.
        </p>
        <p className="text-md text-gray-600 mb-2">
          It’s important to apply for a tourist visa well in advance of your
          planned travel date, as processing times can vary. Applicants must
          also ensure they meet all entry requirements and follow the rules of
          the visa, including not overstaying their permitted stay. Violating
          visa conditions can lead to fines, deportation, or difficulties
          obtaining visas in the future.
        </p>
        <p className="text-md text-gray-600 mb-2">
          Many popular travel destinations such as the United States, United
          Kingdom, Canada, and countries in the Schengen Area offer tourist
          visas for travelers around the world. Some also offer visa-on-arrival
          or electronic travel authorizations (ETAs) to simplify the process.
          Regardless of the destination, planning ahead and providing accurate
          documentation is key to a successful tourist visa application.
        </p>

        <div className="flex flex-col md:flex-row w-full gap-10">
          <div className="w-full md:w-1/2">
            <Image
              src="/visa.jpg"
              alt="Visa Information"
              width={800}
              height={400}
              className="mt-6 rounded-lg mx-auto w-full h-auto"
            />
          </div>
          <div className="w-full md:w-1/2">
            <h1 className="text-2xl font-bold mt-10 mb-4">Documents Required for tourist visa</h1>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloribus adipisci obcaecati a assumenda eos magni aliquid voluptatem, fugiat vel vitae animi numquam aspernatur</li>
              <li>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloribus adipisci obcaecati a assumenda eos magni aliquid voluptatem, fugiat vel vitae animi numquam aspernatur</li>
              <li>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloribus adipisci obcaecati a assumenda eos magni aliquid voluptatem, fugiat vel vitae animi numquam aspernatur</li>
              <li>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloribus adipisci obcaecati a assumenda eos magni aliquid voluptatem, fugiat vel vitae animi numquam aspernatur</li>
              <li>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloribus adipisci obcaecati a assumenda eos magni aliquid voluptatem, fugiat vel vitae animi numquam aspernatur</li>
            </ul>
          </div>
        </div>

        <div className="p-4 mt-10">
          <h1 className="text-2xl font-semibold text-center mb-8">Passport To Paradise: <span className="text-red-500">Your Next Destination </span></h1>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
            {visa.map((item, index) => (
              <div key={index} className="bg-[#ebebeb] border border-gray-200 px-6 rounded-lg flex items-center justify-between text-center hover:shadow-lg transition">
                <Image
                  src={item.image}
                  alt={item.country}
                  width={60}
                  height={60}
                  className="mb-3"
                />
                <p className="font-semibold text-gray-800 text-lg mb-1">{item.country}</p>
                </div>
            ))}
          </div>
        </div>
      </div>
      <Faq />
    </div>
  );
};

export default Visa;

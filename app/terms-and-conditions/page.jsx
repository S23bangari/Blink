import Image from "next/image";
import React from "react";

const TermsAndConditions = () => {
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
          Terms and Conditions
        </h1>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-10">
        <section className="space-y-6 text-gray-800">
            <h1 className="text-black text-center text-3xl font-semibold">Terms and Conditions</h1>
            <ul className="list-disc list-inside space-y-3 text-gray-700">
                <li>The above rates are subject to availability, 100% amount needs to be paid for flight tickets in advance for the issuance of tickets; while doing flight ticket if the price varies, then the same shall be borne by the traveler or any alternate option will be advised, if available.</li>
                <li>In case you have made flight partial payment, and if the full payment is not made on time, the booking will auto cancel and the initial deposit will not be refunded.</li>
                <li>Your Package is confirmed as per confirmed date ROE + 50 Paise, and final Payment/installment will change as per ROE on the date of payment. (that is Installment may change as per the rate of USD.)</li>
                <li>Date of travel change, or any other change requested by the traveler after confirmed booking, depends on availability, and if any price change happens to be borne by traveler only.</li>
                <li>In case the hotels as mentioned in quotation are not available from hotel/supplier end, then we shall provide similar alternate properties, change in the price if any will be advised and be borne by the traveler.</li>
            </ul>
        </section>
      </div>
    </div>
  );
};

export default TermsAndConditions;

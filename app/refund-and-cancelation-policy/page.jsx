import Image from "next/image";
import React from "react";

const RefundAndCancelationPolicy = () => {
  return (
    <div className="w-full bg-white">
      <div className="relative w-full h-80 md:h-96">
        <Image
          src="/refund-and-cancelation-policy.jpg"
          alt="Refund and Cancelation Policy"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <h1 className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-white text-center drop-shadow-lg">
          Refund and Cancelation Policy
        </h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <section className=" text-gray-800">
          <h1 className="text-black text-center text-3xl font-semibold mb-8">
            Refund and Cancelation Policy
          </h1>
          <ul className="list-disc list-inside space-y-3 text-gray-700">
            <li>
              All Cancellations should be intimated through email and the refund policy will be effective from the date of receipt of this Email: Info@kanholidays.com
            </li>
            <li>
              Token Amount is Non-Refundable but if the cancellation is because of a natural disaster so in the case token amount is refundable.
            </li>
            <li>
            If canceled 45 days or more before departure: 25% of the total package price would be retained as the cancellation fee.
            </li>
            <li>
             If canceled 45 to 30 days before departure: 50% of the total package price would be retained as the cancellation fee.
            </li>
            <li>
              If canceled 30 to 15 days before departure: 75% of the total package price would be retained as the cancellation fee.
            </li>
            <li>
                15 to fewer days before check-in Total amount will be forfeited and no refund shall be given.
            </li>
            <li>
                No shows (Not informed): 100% of the package price would be retained as a cancellation fee.
            </li>
            <li>
                No refunds shall be given in case of any cancellations due to natural calamities.
            </li>
            <li>
                No refunds shall be given in case of any cancellations due to natural calamities.
            </li>
            <li>
                For Flights/Trains/Buses, the cancellation will be as per the cancellation policy of Airlines/Train/Transport respectively where Convenience fees and discounts are non-refundable.
            </li>
            <li>
                Please note, TCS once collected cannot be refunded in case of any cancellation/modification. You can claim the TCS amount as an adjustment against Income Tax payable at the time of filing the return of income.
            </li>
            <li>
                Visa fees and visa handling charges are non-refundable.
            </li>
            <li>
                Viz Travels only provide visa service and plays no role in the grant or rejection of visa. The decision for the grant or rejection of a visa is at the sole discretion of the concerned embassy/high commission.
            </li>
            <li>
                In case of rejection of visa, a refund will be provided as per the cancellation policy for the package.
            </li>
            <li>
                In case, a transit visa is required by the customer, the responsibility for obtaining the same shall lie on the customer.
            </li>
            <li>
                The cancellation amount/charges will be calculated as per the total booking amount, irrespective of whether the full booking amount has been paid or not.
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default RefundAndCancelationPolicy;

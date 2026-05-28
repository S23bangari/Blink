import Image from "next/image";
import Link from "next/link";
import React from "react";

const PaymentPolicy = () => {
  return (
    <div className="w-full bg-white">
      <div className="relative w-full h-80 md:h-96">
        <Image
          src="/payment-policy.jpeg"
          alt="Payment Policy"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <h1 className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-white text-center drop-shadow-lg">
          Payment Policy
        </h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <section className=" text-gray-800">
          <h1 className="text-black text-center text-3xl font-semibold mb-8">
            Payment Policy
          </h1>
          <p className="text-md text-gray-600 mb-3">
            All Cancellations should be intimated through email and refund
            policy will be effective from the date of receipt of this Email :{" "}
            <Link
              href="mailto:Info@kanholidays.com"
              className="text-blue-400"
            >
              Info@kanholidays.com
            </Link>
            .
          </p>
          <p className="text-md text-gray-600 mb-3">
            Token Amount is Non-Refundable but if the cancel is because of the
            natural disaster so in that case token amount is refundable.
          </p>

          <p className="text-md text-gray-600 mb-3">
            If canceled 45 days or more before departure: 25% of the total
            package price would be retained as the cancellation fee.
          </p>

          <p className="text-md text-gray-600 mb-3">
            If canceled 45 to 30 days before departure: 50% of the total package
            price would be retained as the cancellation fee.
          </p>

          <p className="text-md text-gray-600 mb-3">
            If canceled 30 to 15 days before departure: 75% of the total package
            price would be retained as the cancellation fee.
          </p>

          <p className="text-md text-gray-600 mb-3">
            15 to fewer days before check-in Total amount will be forfeited and
            no refund shall be given.
          </p>

          <p className="text-md text-gray-600 mb-3">
            No shows (Not informed): 100% of the package price would be retained
            as a cancellation fee.
          </p>

          <p className="text-md text-gray-600 mb-3">
            No refunds shall be given in case of any cancellations due to
            natural calamities.
          </p>

          <p className="text-md text-gray-600 mb-3">
            Cancellation may change according to the Hotel/Supplier cancellation
            policy. (if any inclusion of package is non-refundable no refund
            will be done for that inclusion).
          </p>
          <p className="text-md text-gray-600 mb-3">
            For Flights/Trains/Buses, the cancellation will be as per the
            cancellation policy of Airlines/Train/Transport respectively where
            Convenience fees and discounts are non- refundable.
          </p>

          <p className=" text-md text-gray-600 mb-3">
            Please note, TCS once collected cannot be refunded in case of any
            cancellation / modification. You can claim the TCS amount as
            adjustment against Income Tax payable at the time of filing the
            return of income.
          </p>

          <p className="text-md text-gray-600 mb-3">
            Visa fees and visa handling charges are non-refundable.
          </p>

          <p className=" text-md text-gray-600 mb-3">
            Viz Travels only provide visa service and plays no role in the grant
            or rejection of visa. The decision for the grant or rejection of
            visa is at the sole discretion of the concerned embassy/high
            commission.
          </p>

          <p className="text-md text-gray-600 mb-3">
            In case of rejection of visa, refund will be provided as per the
            cancellation policy for the package.
          </p>
          <p className="text-md text-gray-600 mb-3">
            In case, transit visa is required by the customer, the
            responsibility for obtaining the same shall lie on the customer.
          </p>

          <p className="text-md text-gray-600">
            The cancellation amount/charges will be calculated as per the total
            booking amount, irrespective of whether the full booking amount has
            been paid or not.
          </p>
        </section>
      </div>
    </div>
  );
};

export default PaymentPolicy;
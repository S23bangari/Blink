import React, { useState } from "react";
import Image from "next/image";
import { Star, X } from "lucide-react";
import { reviews } from "@/lib/data";

const Reviews = () => {
  const [selectedReview, setSelectedReview] = useState(null);

  const handleReadMore = (review) => {
    setSelectedReview(review);
  };

  const closeModal = () => {
    setSelectedReview(null);
  };
 
  return (
    <>
      <div className="max-w-7xl mx-auto mt-4 mb-12 px-4 md:px-20">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Reviews From Our Travelers</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="flex flex-row border border-gray-200 shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300 bg-white"
            >
              {/* Image Section - Left Side */}
              <div className="relative w-48 h-auto flex-shrink-0">
                <Image
                  src={review.image}
                  alt={review.name}
                  width={192}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content Section - Right Side */}
              <div className="flex flex-col p-5 gap-3 flex-1">
                {/* Star Rating */}
                <div className="flex gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                </div>

                {/* Comment */}
                <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                  {review.comment}
                </p>

                {/* Read More Link */}
                <button
                  onClick={() => handleReadMore(review)}
                  className="text-blue-500 text-sm font-medium hover:underline self-start"
                >
                  Read more...
                </button>

                {/* Name */}
                <h2 className="text-base font-semibold text-gray-900 mt-auto">
                  {review.name}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Popup */}
      {selectedReview && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-opacity-50 z-40 backdrop-blur-sm"
            onClick={closeModal}
          />

          {/* Modal Content */}
          <div className="fixed inset-0 flex items-center justify-center z-50 ">
            <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in duration-200">
              {/* Close button */}
              <button
                onClick={closeModal}
                className="absolute top-6 right-6 bg-white text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full p-2 transition-colors z-10"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>

              {/* Image */}
              <div className="relative w-full h-64 rounded-t-2xl overflow-hidden mb-6">
                <Image
                  src={selectedReview.image}
                  alt={selectedReview.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Star Rating */}
              <div className="flex justify-center gap-1 mb-2 px-4">
                <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              </div>

              {/* Full Comment */}
              <p className="text-base px-8 text-gray-700 leading-relaxed mb-2">
                {selectedReview.comment}
              </p>

              {/* Name */}
              <h2 className="text-xl text-center px-8 mb-4 font-bold text-gray-900">
                {selectedReview.name}
              </h2>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Reviews;

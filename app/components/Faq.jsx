"use client";
import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { fetchFaqs } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [faqData, setFaqData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFaqs = async () => {
      try {
        const data = await fetchFaqs();
        setFaqData(data);
      } catch (error) {
        console.error("Error loading FAQs:", error);
        setFaqData([]);
      } finally {
        setLoading(false);
      }
    };

    loadFaqs();
  }, []);
  return (
    <main className="max-w-5xl mx-auto mb-12 px-4">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-gray-900 mb-2">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-600">
          Everything you need to know about our services
        </p>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center h-screen text-xl">
          <Button disabled size="sm">
            <Spinner /> Loading...
          </Button>
        </div>
      )}

      {/* FAQ Accordion */}
      {!loading && (
        <div className="space-y-4">
          {faqData.length > 0 ? (
            faqData.map((item, index) => (
              <div
                key={item._id || index}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-100"
              >
                {/* Question Button */}
                <button
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                >
                  <span className="text-lg font-semibold text-gray-900 pr-8 group-hover:text-green-600 transition-colors">
                    {item.question}
                  </span>
                  <div
                    className={`shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center transition-all duration-300 ${
                      activeIndex === index
                        ? "bg-green-600 rotate-180"
                        : "group-hover:bg-green-200"
                    }`}
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-colors ${
                        activeIndex === index ? "text-white" : "text-green-600"
                      }`}
                    />
                  </div>
                </button>

                {/* Answer */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    activeIndex === index
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  } overflow-hidden`}
                >
                  <div className="px-6 pb-6 pt-2">
                    <p className="text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No FAQs available yet.</p>
            </div>
          )}
        </div>
      )}
    </main>
  );
};

export default Faq;

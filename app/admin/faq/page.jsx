"use client";
import { toast } from "sonner"
import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchFaqs, createFaq, updateFaq, deleteFaq } from "@/lib/api";

export default function FaqPage() {
  const [faqs, setFaqs] = useState([]);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const loadFaqs = async () => {
    setLoading(true);
    const data = await fetchFaqs();
    setFaqs(data);
    setLoading(false);
  };

  useEffect(() => {
    loadFaqs();
  }, []);

  // Create or Update FAQ
  const handleSubmit = async (e) => {
    e.preventDefault();

    let result;
    if (editingId) {
      result = await updateFaq(editingId, question, answer, token);
      if(result.ok) {
        toast.success("FAQ has been updated.")
      }
    } else {
      result = await createFaq(question, answer, token);
      if(result.ok) {
        toast.success("FAQ has been created.")
      }
    }

    if (result.ok) {
      setQuestion("");
      setAnswer("");
      setEditingId(null);
      loadFaqs();
    } else {
      toast.error(result.data.error || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this FAQ?")) {
      const result = await deleteFaq(id, token);
      if (result.ok) {
        loadFaqs();
      } else {
        alert(result.data.error || "Failed to delete FAQ");
      }
    }
  };

  const handleEdit = (faq) => {
    setEditingId(faq._id);
    setQuestion(faq.question);
    setAnswer(faq.answer);
  };


  
  return (
    <div className="max-w-3xl mx-auto mt-8">
        <div className="flex items-center mb-6 justify-between">
            <h1 className="text-2xl font-bold mb-6">Manage FAQs</h1>
            <Link href="/admin/dashboard" className="px-4 py-2 bg-green-600 text-white rounded">
              Go to Dashboard
            </Link>
        </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-4 bg-white shadow rounded mb-6 space-y-4">
        <input
          type="text"
          placeholder="Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />

        <textarea
          placeholder="Answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          {editingId ? "Update FAQ" : "Add FAQ"}
        </button>
      </form>

      {/* Table */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="text-xl font-semibold mb-4">All FAQs</h2>

        {loading ? (
          <p className="text-center text-gray-500">Loading FAQs...</p>
        ) : (
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq._id}
                className="border-b pb-3 flex justify-between items-start"
              >
                <div>
                  <p className="font-semibold">{faq.question}</p>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>

                <div className="space-x-2 space-y-2">
                  <button
                    onClick={() => handleEdit(faq)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(faq._id)}
                    className="px-3 py-1 bg-red-600 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {faqs.length === 0 && (
              <p className="text-center text-gray-500">No FAQs added yet.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

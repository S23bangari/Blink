"use client";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { fetchHeroSlides, createHeroSlide, updateHeroSlide, deleteHeroSlide } from "@/lib/api";
import { toast } from "sonner"

export default function HeroSlidesPage() {
  const [slides, setSlides] = useState([]);
  const [img, setImg] = useState("");
  const [destination, setDestination] = useState("");
  const [tagLine, setTagLine] = useState("");
  const [description, setDescription] = useState("");
  const [redirectURL, setRedirectURL] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const loadSlides = async () => {
    try {
      setLoading(true);
      const data = await fetchHeroSlides();
      setSlides(data);
    } catch (error) {
      console.error("Error loading slides:", error);
      setSlides([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSlides();
  }, []);

  // Submit Create/Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    const slideData = {
      img,
      destination,
      tagLine,
      description,
      redirectUrl: redirectURL,
    };

    let res;
    if (editingId) {
      res = await updateHeroSlide(editingId, slideData, token);
      if(res.ok) {
        toast.success("Slide has been updated.")
      }
    } else {
      res = await createHeroSlide(slideData, token);
      if(res.ok) {
        toast.success("Slide has been created.")
      }
    }

    if (res.ok) {
      setImg("");
      setDestination("");
      setTagLine("");
      setDescription("");
      setRedirectURL("");
      setEditingId(null);
      loadSlides();
    } else {
      alert(res.data.error || "Error saving slide");
      toast.error(res.data.error || "Error saving slide");
    }
  };

  // Edit Slide
  const handleEdit = (slide) => {
    setEditingId(slide._id);
    setImg(slide.img);
    setDestination(slide.destination);
    setTagLine(slide.tagLine);
    setDescription(slide.description);
    setRedirectURL(slide.redirectUrl);
  };

  // Delete Slide
  const handleDelete = async (id) => {
    if (!confirm("Delete this slide?")) return;
    const res = await deleteHeroSlide(id, token);
    if (res.ok) {
      toast.success("Slide has been deleted.");
      loadSlides();
    } else {
      alert(res.data.error || "Failed to delete slide");
      toast.error(res.data.error || "Failed to delete slide");  
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <div className="flex items-center justify-between mb-6"> 
      <h1 className="text-2xl font-bold mb-6">Manage Hero Slides</h1>
      <Link href="/admin/dashboard" className="text-blue-600 hover:underline">
        Go to Dashboard <ArrowRightIcon className="inline-block ml-1" />
      </Link>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-4 bg-white shadow rounded">
        <input
          type="text"
          placeholder="Image URL"
          value={img}
          onChange={(e) => setImg(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />

        <input
          type="text"
          placeholder="Destination : ex- Paris, France"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />

        <input
          type="text"
          placeholder="Tagline : ex- Experience the Land of the Rising Sun"
          value={tagLine}
          onChange={(e) => setTagLine(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />

        <textarea
          placeholder="Description : ex- Discover the perfect blend of ancient traditions and modern wonders in Japan. From the bustling streets of Tokyo to the serene temples of Kyoto, embark on a journey that will captivate your senses and leave you with unforgettable memories."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full h-25 mb-3 p-2 border rounded"
          required
        />

        <input
          type="text"
          placeholder="Redirect URL : ex- /international/japan"
          value={redirectURL}
          onChange={(e) => setRedirectURL(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />

        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded"
        >
          {editingId ? "Update Slide" : "Add Slide"}
        </button>
      </form>

      {/* Slides List */}
      <div className="mt-8 bg-white shadow rounded p-4 space-y-4">
        <h2 className="text-xl font-semibold">All Slides</h2>

        {loading ? (
          <p className="text-center text-gray-500">Loading slides...</p>
        ) : slides.length === 0 ? (
          <p className="text-center text-gray-500">No slides added yet.</p>
        ) : (
          slides.map((slide) => (
            <div
              key={slide._id}
              className="border-b pb-3 flex justify-between items-start"
            >
              <div className="space-y-2">
                <img
                  src={slide.img}
                  alt="slide image"
                  className="w-40 h-24 object-cover rounded"
                />
                <p><strong>Destination:</strong> {slide.destination}</p>
                <p><strong>Tagline:</strong> {slide.tagLine}</p>
                <p><strong>Description:</strong> {slide.description}</p>
                <p><strong>Redirect:</strong> {slide.redirectUrl}</p>
              </div>

              <div className="space-x-2 space-y-4">
                <button
                  onClick={() => handleEdit(slide)}
                  className="px-3 py-1 bg-yellow-500 text-white rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(slide._id)}
                  className="px-3 py-1 bg-red-600 text-white rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

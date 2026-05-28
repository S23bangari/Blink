"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  fetchDestinations,
  createDestination,
  updateDestination,
  deleteDestination,
} from "@/lib/api";
import { Input } from "@/components/ui/input";
import FileUploader from "@/app/components/FileUploader";

export default function DestinationPage() {
  const categories = ["international", "domestic"];

  const [destinations, setDestinations] = useState([]);
  const [selectedImages, setSelectedImages] = useState([]); // raw File objects
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // Initial Form Structure
  const initialForm = {
    name: "",
    slug: "",
    description: "",
    category: "",
    images: [], // stored URLs
    isActive: true,
  };

  const [form, setForm] = useState(initialForm);

  // Load Destinations
  const loadDestinations = async () => {
    setLoading(true);
    const data = await fetchDestinations();
    setDestinations(data);
    setLoading(false);
  };

  useEffect(() => {
    loadDestinations();
  }, []);

  // Auto-generate slug
  useEffect(() => {
    if (!form.name) return;

    if (!window.__manualSlugChange) {
      const newSlug = form.name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

      updateField("slug", newSlug);
    }
  }, [form.name]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  // -----------------------------------------
  // SUBMIT FORM (UPLOAD IMAGES + SAVE RECORD)
  // -----------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name) return toast.error("Name is required");
    if (!form.category) return toast.error("Select a category");
    if (!form.description) return toast.error("Description required");

    let uploadedImageUrls = [];

    // 1️⃣ Upload NEW images when admin clicks submit
    if (selectedImages.length > 0) {
      const formData = new FormData();
      selectedImages.forEach((img) => formData.append("file", img));

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadRes.json();

      if (!uploadRes.ok) {
        return toast.error(uploadData.error || "Image upload failed");
      }

      // backend returns array of uploaded paths
      uploadedImageUrls = uploadData.paths || [];
    }

    // 2️⃣ Merge uploaded images with existing ones (for editing)
    const finalData = {
      ...form,
      images: [...form.images, ...uploadedImageUrls],
    };

    // 3️⃣ Create or Update destination
    let res;
    if (editingId) {
      res = await updateDestination(editingId, finalData, token);
    } else {
      res = await createDestination(finalData, token);
    }

    if (res.ok) {
      toast.success(
        editingId
          ? "Destination updated successfully!"
          : "Destination created successfully!"
      );

      // Reset form
      setForm(initialForm);
      setSelectedImages([]);
      setEditingId(null);
      window.__manualSlugChange = false;
      loadDestinations();
    } else {
      toast.error(res.data.error || "Something went wrong");
    }
  };

  // Edit destination
  const handleEdit = (dest) => {
    setEditingId(dest._id);
    setForm({
      name: dest.name || "",
      slug: dest.slug || "",
      description: dest.description || "",
      category: dest.category || "",
      images: dest.images || [],
      isActive: dest.isActive ?? true,
    });

    setSelectedImages([]); // new images will be added on top
  };

  // Delete destination
  const handleDelete = async (id) => {
    if (!confirm("Delete this destination?")) return;

    const res = await deleteDestination(id, token);
    if (res.ok) {
      toast.success("Destination deleted");
      loadDestinations();
    } else {
      toast.error(res.data.error || "Error deleting");
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold mb-6">Manage Destinations</h1>
        <Link
          href="/admin/dashboard"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Go to Dashboard
        </Link>
      </div>

      {/* LIST OF DESTINATIONS */}
      <div className="bg-white shadow rounded p-4 mb-8">
        {loading ? (
          <p className="text-center">Loading...</p>
        ) : destinations.length === 0 ? (
          <p className="text-center text-gray-500">No destinations yet.</p>
        ) : (
          <>
            {destinations.slice(0, 2).map((d) => (
              <div
                key={d._id}
                className="flex justify-between border-b py-3 items-center"
              >
                <div>
                  <p className="font-bold">{d.name}</p>
                  <p className="text-gray-600 text-sm">
                    Category: {d.category}
                  </p>
                  <p className="text-xs text-gray-500">{d.slug}</p>
                </div>

                <div className="space-x-2">
                  <button
                    onClick={() => handleEdit(d)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(d._id)}
                    className="px-3 py-1 bg-red-600 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            <button
              onClick={() => setShowAll(!showAll)}
              className="mt-4 px-4 py-2 bg-gray-200 rounded"
            >
              {showAll ? "Show Less" : "Show All"}
            </button>

            {showAll &&
              destinations.slice(2).map((d) => (
                <div
                  key={d._id}
                  className="flex justify-between border-b py-3 items-center"
                >
                  <div>
                    <p className="font-bold">{d.name}</p>
                    <p className="text-gray-600 text-sm">
                      Category: {d.category}
                    </p>
                    <p className="text-xs text-gray-500">{d.slug}</p>
                  </div>
                  <div className="space-x-2">
                    <button
                      onClick={() => handleEdit(d)}
                      className="px-3 py-1 bg-yellow-500 text-white rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(d._id)}
                      className="px-3 py-1 bg-red-600 text-white rounded"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
          </>
        )}
      </div>

      {/* FORM */}
      <div className="bg-white shadow-lg rounded p-6">
        <h2 className="text-2xl font-semibold mb-4">
          {editingId ? "Edit Destination" : "Add New Destination"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <input
            type="text"
            placeholder="Destination Name (ex: Europe, Thailand, Rajasthan)"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="w-full p-2 border rounded"
          />

          {/* Slug */}
          <input
            type="text"
            placeholder="Slug"
            value={form.slug}
            onChange={(e) => {
              window.__manualSlugChange = true;
              updateField("slug", e.target.value);
            }}
            className="w-full p-2 border rounded"
          />

          {/* Category */}
          <div>
            <p className="font-semibold mb-1">Category</p>
            {categories.map((cat) => (
              <label key={cat} className="flex items-center gap-2 mb-2">
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={form.category === cat}
                  onChange={(e) => updateField("category", e.target.value)}
                />
                {cat}
              </label>
            ))}
          </div>

          {/* Description */}
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            className="w-full p-2 border rounded"
            rows={4}
          />

          {/* Images Upload */}
          <div>
            <FileUploader
              label="Upload Destination Images"
              multiple={true}
              existingImages={form.images}
              onFilesSelected={(files) => setSelectedImages(files)}
              onExistingImagesChange={(updatedImages) =>
                updateField("images", updatedImages)
              }
            />
          </div>
              
          {/* Active Toggle */}
          <div className="flex items-center gap-3 mt-4">
            <Checkbox
              id="active"
              checked={form.isActive}
              onCheckedChange={(v) => updateField("isActive", !!v)}
            />
            <Label htmlFor="active">Active Destination</Label>
          </div>

          <button
            type="submit"
            className="px-8 py-2 bg-blue-600 text-white rounded mt-4"
          >
            {editingId ? "Update Destination" : "Create Destination"}
          </button>
        </form>
      </div>
    </div>
  );
}

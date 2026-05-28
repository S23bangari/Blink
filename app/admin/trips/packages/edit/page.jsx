"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { toast } from "sonner";

import {
  fetchPackages,
  createPackage,
  updatePackage,
  deletePackage,
  fetchDestinations,
} from "@/lib/api";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import FileUploader from "@/app/components/FileUploader";

export default function PackagesPage() {
  const [packagesList, setPackagesList] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [selectedImages, setSelectedImages] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // Initial form structure
  const emptyForm = {
    destination: "",
    name: "",
    slug: "",
    description: "",
    images: [],
    duration: "",
    price: "",
    originalPrice: "",
    discount: "",
    destinationType: "",
    packageType: [],
    itnerary: [{ day: 1, activities: "" }],
    inclusions: [""],
    exclusions: [""],
    thingsToPack: [""],
    tripFaqs: [{ question: "", answer: "" }],
    isActive: true,
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    loadData();
  }, []);

  // Load all data
  const loadData = async () => {
    setLoading(true);
    const pkgs = await fetchPackages();
    const dests = await fetchDestinations();
    setPackagesList(pkgs);
    setDestinations(dests);
    setLoading(false);
  };

  // Auto slug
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

  // Auto discount calculation
  useEffect(() => {
    if (form.price && form.originalPrice) {
      const d = ((form.originalPrice - form.price) / form.originalPrice) * 100;
      updateField("discount", Math.round(d));
    }
  }, [form.price, form.originalPrice]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const updateArrayField = (key, index, value) => {
    const arr = [...form[key]];
    arr[index] = value;
    setForm((prev) => ({ ...prev, [key]: arr }));
  };

  const addToArray = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: [...prev[key], val] }));
  };

  const removeArrayItem = (key, index) => {
    setForm((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, i) => i !== index),
    }));
  };

  // Save package
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.destination) return toast.error("Select destination");
  if (!form.name) return toast.error("Package name required");
  if (!form.description) return toast.error("Description required");

  let uploadedImageUrls = [];

  // 1️⃣ Upload NEW images only on form submit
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

    uploadedImageUrls = uploadData.paths || [];
  }

  // 2️⃣ Merge old + new images
  const payload = {
    ...form,
    images: [...form.images, ...uploadedImageUrls],
  };

  // 3️⃣ Send final data to backend
  let res;

  if (editingId) {
    res = await updatePackage(editingId, payload, token);
  } else {
    res = await createPackage(payload, token);
  }

  if (res.ok) {
    toast.success(editingId ? "Package updated!" : "Package created!");

    setForm(emptyForm);
    setSelectedImages([]); // FIX: clear new images
    setEditingId(null);
    window.__manualSlugChange = false;
    loadData();
  } else {
    toast.error(res.data.error || "Something went wrong");
  }
};


  // Edit package
  const handleEdit = (pkg) => {
    setEditingId(pkg._id);
    setForm({
      destination: pkg.destination?._id || "",
      name: pkg.name || "",
      slug: pkg.slug || "",
      description: pkg.description || "",
      images:
        pkg.images && pkg.images.length
          ? pkg.images.map((img) => img || "")
          : [],
      duration: pkg.duration || "",
      price: pkg.price || "",
      originalPrice: pkg.originalPrice || "",
      discount: pkg.discount || "",
      destinationType: pkg.destinationType || "",
      packageType: pkg.packageType || [],
      itnerary: pkg.itnerary.length
        ? pkg.itnerary
        : [{ day: 1, title: "", activities: "" }],
      inclusions: pkg.inclusions.length ? pkg.inclusions : [""],
      exclusions: pkg.exclusions.length ? pkg.exclusions : [""],
      thingsToPack: pkg.thingsToPack.length ? pkg.thingsToPack : [""],
      tripFaqs: pkg.tripFaqs.length
        ? pkg.tripFaqs
        : [{ question: "", answer: "" }],
      isActive: pkg.isActive ?? true,
    });
  };

  // Delete package
  const handleDelete = async (id) => {
    if (!confirm("Delete this package?")) return;

    const res = await deletePackage(id, token);
    if (res.ok) {
      toast.success("Package deleted");
      loadData();
    } else {
      toast.error(res.data.error || "Error deleting");
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold mb-6">Manage Packages</h1>
        <Link
          href="/admin/dashboard"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Go to Dashboard
        </Link>
      </div>

      {/* LIST */}
      <div className="bg-white shadow rounded p-4 mb-8">
        <h2 className="text-xl font-semibold mb-4">All Packages</h2>

        {loading ? (
          <p>Loading...</p>
        ) : packagesList.length === 0 ? (
          <p className="text-gray-600 text-center">No packages yet</p>
        ) : (
          <>
            {(showAll ? packagesList : packagesList.slice(0, 2)).map((p) => (
              <div
                key={p._id}
                className="flex justify-between items-center border-b py-3"
              >
                <div>
                  <p className="font-bold">{p.name}</p>
                  <p className="text-xs text-gray-600">{p.slug}</p>
                  <p className="text-sm text-gray-500">
                    Destination: {p.destination?.name}
                  </p>
                </div>

                <div className="space-x-2">
                  <button
                    onClick={() => handleEdit(p)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(p._id)}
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
            {showAll && (
              <>
                {packagesList.slice(2).map((p) => (
                  <div
                    key={p._id}
                    className="flex justify-between items-center border-b py-3"
                  >
                    <div>
                      <p className="font-bold">{p.name}</p>
                      <p className="text-xs text-gray-600">{p.slug}</p>
                      <p className="text-sm text-gray-500">
                        Destination: {p.destination?.name}
                      </p>
                    </div>
                    <div className="space-x-2">
                      <button
                        onClick={() => handleEdit(p)}
                        className="px-3 py-1 bg-yellow-500 text-white rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(p._id)}
                        className="px-3 py-1 bg-red-600 text-white rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}
          </>
        )}
      </div>

      {/* FORM */}
      <div className="bg-white shadow-lg rounded p-6">
        <h2 className="text-2xl font-semibold mb-4">
          {editingId ? "Edit Package" : "Add Package"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Destination Selection */}
          <select
            value={form.destination}
            onChange={(e) => {
              const destId = e.target.value;
              updateField("destination", destId);

              const dest = destinations.find((d) => d._id === destId);
              if (dest) updateField("destinationType", dest.category); // domestic / international
            }}
            className="w-full p-2 border rounded"
          >
            <option value="">Select Destination</option>
            {destinations.map((d) => (
              <option key={d._id} value={d._id}>
                {d.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={form.destinationType}
            disabled
            className="w-full p-2 border rounded bg-gray-100"
            placeholder="Destination Type (auto-filled)"
          />

          {/* Name */}
          <input
            type="text"
            placeholder="Package Name"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="w-full p-2 border rounded"
            required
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
          {/* CATEGORY */}
          <div>
            <p className="font-semibold mb-2">Package Type</p>

            {[
              "upcoming",
              "honeymoon",
              "island",
              "adventure",
              "nature",
              "beach",
              "wildlife",
              "hill-station",
              "romantic",
            ].map((cat) => (
              <label key={cat} className="flex items-center gap-2 mb-2">
                <Checkbox
                  checked={form.packageType.includes(cat)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      updateField("packageType", [...form.packageType, cat]);
                    } else {
                      updateField(
                        "packageType",
                        form.packageType.filter((c) => c !== cat)
                      );
                    }
                  }}
                />
                <span className="capitalize">{cat}</span>
              </label>
            ))}
          </div>

          {/* Description */}
          <textarea
            rows={4}
            placeholder="Description"
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            className="w-full p-2 border rounded"
          />
          {/* Images */}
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

          {/* Duration */}
          <input
            type="text"
            placeholder="Duration (e.g: 7 Days / 6 Nights)"
            value={form.duration}
            onChange={(e) => updateField("duration", e.target.value)}
            className="w-full p-2 border rounded"
          />

          {/* Pricing */}
          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              placeholder="Price - eg: 25000"
              value={form.price}
              onChange={(e) => updateField("price", Number(e.target.value))}
              className="p-2 border rounded"
            />
            <input
              type="number"
              placeholder="Original Price - eg: 30000"
              value={form.originalPrice}
              onChange={(e) =>
                updateField("originalPrice", Number(e.target.value))
              }
              className="p-2 border rounded"
            />
          </div>

          {/* Discount */}
          <input
            type="number"
            disabled
            placeholder="Discount %"
            value={form.discount}
            className="w-full p-2 border rounded"
          />

          {/* ITERARY */}
          <div>
            <h3 className="font-semibold mb-2">Itinerary</h3>
            {form.itnerary.map((day, i) => (
              <div key={i} className="p-2 border rounded space-y-2 mb-2">
                <input
                  type="number"
                  placeholder="Day"
                  value={day.day}
                  onChange={(e) => {
                    const arr = [...form.itnerary];
                    arr[i].day = e.target.value;
                    updateField("itnerary", arr);
                  }}
                  className="w-full p-2 border rounded"
                />
                <textarea
                  placeholder="Title"
                  value={day.title}
                  onChange={(e) => {
                    const arr = [...form.itnerary];
                    arr[i].title = e.target.value;
                    updateField("itnerary", arr);
                  }}
                  className="w-full p-2 border rounded"
                />
                <textarea
                  placeholder="Activities"
                  value={day.activities}
                  onChange={(e) => {
                    const arr = [...form.itnerary];
                    arr[i].activities = e.target.value;
                    updateField("itnerary", arr);
                  }}
                  className="w-full p-2 border rounded"
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem("itnerary", i)}
                  className="px-2 py-1 bg-red-600 text-white rounded"
                >
                  Remove
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                addToArray("itnerary", {
                  day: form.itnerary.length + 1,
                  title: "",
                  activities: "",
                })
              }
              className="px-4 py-1 bg-green-600 text-white rounded"
            >
              + Add Day
            </button>
          </div>

          {/* Inclusions */}
          <div>
            <h3 className="font-semibold mb-2">Inclusions</h3>
            {form.inclusions.map((inc, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Inclusion"
                  value={inc}
                  onChange={(e) =>
                    updateArrayField("inclusions", i, e.target.value)
                  }
                  className="w-full p-2 border rounded"
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem("inclusions", i)}
                  className="px-2 bg-red-500 text-white rounded"
                >
                  X
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() => addToArray("inclusions", "")}
              className="px-4 py-1 bg-green-600 text-white rounded"
            >
              + Add Inclusion
            </button>
          </div>

          {/* Exclusions */}
          <div>
            <h3 className="font-semibold mb-2">Exclusions</h3>
            {form.exclusions.map((ex, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Exclusion"
                  value={ex}
                  onChange={(e) =>
                    updateArrayField("exclusions", i, e.target.value)
                  }
                  className="w-full p-2 border rounded"
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem("exclusions", i)}
                  className="px-2 bg-red-500 text-white rounded"
                >
                  X
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() => addToArray("exclusions", "")}
              className="px-4 py-1 bg-green-600 text-white rounded"
            >
              + Add Exclusion
            </button>
          </div>

          {/* Things To Pack */}
          <div>
            <h3 className="font-semibold mb-2">Things To Pack</h3>
            {form.thingsToPack.map((item, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Item"
                  value={item}
                  onChange={(e) =>
                    updateArrayField("thingsToPack", i, e.target.value)
                  }
                  className="w-full p-2 border rounded"
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem("thingsToPack", i)}
                  className="px-2 bg-red-500 text-white rounded"
                >
                  X
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() => addToArray("thingsToPack", "")}
              className="px-4 py-1 bg-green-600 text-white rounded"
            >
              + Add Item
            </button>
          </div>

          {/* FAQ */}
          <div>
            <h3 className="font-semibold mb-2">FAQs</h3>
            {form.tripFaqs.map((faq, i) => (
              <div key={i} className="p-2 border rounded mb-2 space-y-2">
                <input
                  type="text"
                  placeholder="Question"
                  value={faq.question}
                  onChange={(e) => {
                    const arr = [...form.tripFaqs];
                    arr[i].question = e.target.value;
                    updateField("tripFaqs", arr);
                  }}
                  className="w-full p-2 border rounded"
                />

                <textarea
                  placeholder="Answer"
                  value={faq.answer}
                  onChange={(e) => {
                    const arr = [...form.tripFaqs];
                    arr[i].answer = e.target.value;
                    updateField("tripFaqs", arr);
                  }}
                  className="w-full p-2 border rounded"
                />

                <button
                  type="button"
                  onClick={() => removeArrayItem("tripFaqs", i)}
                  className="px-2 py-1 bg-red-600 text-white rounded"
                >
                  Remove FAQ
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                addToArray("tripFaqs", { question: "", answer: "" })
              }
              className="px-4 py-1 bg-green-600 text-white rounded"
            >
              + Add FAQ
            </button>
          </div>

          {/* Active */}
          <div className="flex items-center gap-3 mt-4">
            <Checkbox
              id="active"
              checked={form.isActive}
              onCheckedChange={(v) => updateField("isActive", !!v)}
            />
            <Label htmlFor="active">Active Package</Label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="px-8 py-2 bg-blue-600 text-white rounded mt-4"
          >
            {editingId ? "Update Package" : "Create Package"}
          </button>
        </form>
      </div>
    </div>
  );
}

"use client";

import React, { useRef, useState, useEffect } from "react";

export default function FileUploader({
  label = "Upload File",
  multiple = false,
  existingImages = [],
  onFilesSelected,
  onExistingImagesChange,
}) {
  const fileInputRef = useRef(null);

  const [files, setFiles] = useState([]); // new files (File objects)
  const [preview, setPreview] = useState([]); // new images preview
  const [oldImages, setOldImages] = useState(existingImages); // URLs of saved images

  // Load existing images when editing
  useEffect(() => {
    setOldImages(existingImages);
  }, [existingImages]);

  // ---------------------------
  // HANDLE FILE SELECTION (NO UPLOAD)
  // ---------------------------
  const handleChange = (e) => {
    const selectedFiles = Array.from(e.target.files);

    const updatedFiles = multiple
      ? [...files, ...selectedFiles]
      : selectedFiles;

    setFiles(updatedFiles);
    setPreview(updatedFiles.map((file) => URL.createObjectURL(file)));

    onFilesSelected?.(updatedFiles);
  };

  // ---------------------------
  // REMOVE OLD IMAGE
  // ---------------------------
  const removeOldImage = (index) => {
    const updated = oldImages.filter((_, i) => i !== index);
    setOldImages(updated);

    // Notify parent to update form.images
    onExistingImagesChange?.(updated);
  };

  // ---------------------------
  // REMOVE NEW IMAGE
  // ---------------------------
  const removeNewImage = (index) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    const updatedPreview = preview.filter((_, i) => i !== index);

    setFiles(updatedFiles);
    setPreview(updatedPreview);

    onFilesSelected?.(updatedFiles);
  };

  // ---------------------------
  // REMOVE ALL NEW IMAGES
  // ---------------------------
  const removeAll = () => {
    setFiles([]);
    setPreview([]);
    onFilesSelected?.([]);
  };

  return (
    <div className="w-full max-w-md p-4 bg-white border rounded-xl shadow">
      <label className="text-sm font-medium">{label}</label>

      {/* Hidden Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple={multiple}
        className="hidden"
        onChange={handleChange}
      />

      {/* Buttons */}
      <div className="flex gap-3 mt-3">
        <button
          type="button"
          onClick={() => fileInputRef.current.click()}
          className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm hover:bg-blue-700"
        >
          Add Image
        </button>

        <button
          type="button"
          onClick={removeAll}
          className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm hover:bg-red-700"
        >
          Remove New
        </button>
      </div>

      {/* OLD Images */}
      {oldImages.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-medium text-gray-700 mb-1">
            Existing Images:
          </p>
          <div className="flex flex-wrap gap-3">
            {oldImages.map((src, i) => (
              src && (
                <div key={i} className="relative">
                  <img
                    src={src}
                    className="w-20 h-20 object-cover rounded-md border"
                  />
                  <button
                    type="button"
                    onClick={() => removeOldImage(i)}
                    className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-1 hover:bg-red-700"
                  >
                    ✕
                  </button>
                </div>
              )
            ))}
          </div>
        </div>
      )}

      {/* NEW Images */}
      {preview.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-medium text-gray-700 mb-1">New Images:</p>
          <div className="flex flex-wrap gap-3">
            {preview.map((src, i) => (
              src && (
                <div key={i} className="relative">
                  <img
                    src={src}
                    className="w-20 h-20 object-cover rounded-md border"
                  />
                  <button
                    type="button"
                    onClick={() => removeNewImage(i)}
                    className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-1 hover:bg-red-700"
                  >
                    ✕
                  </button>
                </div>
              )
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

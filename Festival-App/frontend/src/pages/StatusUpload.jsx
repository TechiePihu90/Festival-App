import React, { useState } from "react";
import axios from "axios";

const FestivalUploadForm = () => {
  const [formData, setFormData] = useState({
    religion: "",
    festivalName: "",
    contentType: "",
    title: "",
    description: "",
    festivalDate: "",
    fileUrl: "",
  });
  const [message, setMessage] = useState("");

  // Religion → Content mapping (same as backend)
  const contentMapping = {
    Hinduism: ["Videos", "Songs", "Bhajan", "Katha"],
    Buddhism: ["Videos", "Songs", "AwakenedOnes", "Tale"],
    Islam: ["Videos", "Songs", "Qulam", "Hadith"],
    Sikhism: ["Videos", "Songs", "Gurbani", "Sermon"],
    Christianity: ["Videos", "Songs", "Hymns", "Narrative"],
  };

  // Handle input changes (non-file inputs)
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle file input
  const handleFileChange = (e) => {
    setFormData({ ...formData, fileUrl: e.target.files[0] });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();

      // Append fields
      Object.keys(formData).forEach((key) => {
        if (formData[key]) {
          data.append(key, formData[key]);
        }
      });

      await axios.post("http://localhost:3000/api/status", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage("✅ Story uploaded successfully!");
      setFormData({
        religion: "",
        festivalName: "",
        contentType: "",
        title: "",
        description: "",
        festivalDate: "",
        fileUrl: "",
      });
    } catch (err) {
      setMessage("❌ Error uploading story! " + (err.response?.data?.error || ""));
    }
  };

  return (
    <div className="bg-gray-900 text-white p-6 rounded-2xl shadow-lg w-full max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center text-pink-400">
        Upload Your Festival Story
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Religion */}
        <select
          name="religion"
          value={formData.religion}
          onChange={(e) =>
            setFormData({ ...formData, religion: e.target.value, contentType: "" })
          }
          className="w-full p-2 rounded-lg text-black"
          required
        >
          <option value="">Select Religion</option>
          {Object.keys(contentMapping).map((religion) => (
            <option key={religion} value={religion}>
              {religion}
            </option>
          ))}
        </select>

        {/* Festival Name */}
        <input
          type="text"
          name="festivalName"
          placeholder="Enter Festival Name"
          value={formData.festivalName}
          onChange={handleChange}
          className="w-full p-2 rounded-lg text-black"
          required
        />

        {/* Content Type */}
        <select
          name="contentType"
          value={formData.contentType}
          onChange={handleChange}
          className="w-full p-2 rounded-lg text-black"
          required
          disabled={!formData.religion}
        >
          <option value="">Select Content Type</option>
          {formData.religion &&
            contentMapping[formData.religion].map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
        </select>

        {/* Title */}
        <input
          type="text"
          name="title"
          placeholder="Enter Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full p-2 rounded-lg text-black"
          required
        />

        {/* Description */}
        <textarea
          name="description"
          placeholder="Enter Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full p-2 rounded-lg text-black"
        ></textarea>

        {/* File Upload */}
        <input
          type="file"
          name="fileUrl"
          onChange={handleFileChange}
          className="w-full p-2 rounded-lg text-black"
        />

        {/* Festival Date */}
        <input
          type="date"
          name="festivalDate"
          value={formData.festivalDate}
          onChange={handleChange}
          className="w-full p-2 rounded-lg text-black"
          required
        />

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-pink-500 to-purple-500 py-2 rounded-xl font-bold hover:scale-105 transition-transform"
        >
          Upload Story
        </button>
      </form>

      {message && <p className="mt-4 text-center">{message}</p>}
    </div>
  );
};

export default FestivalUploadForm;

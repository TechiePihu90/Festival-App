// models/Status.js
const mongoose = require("mongoose");

const storySchema = new mongoose.Schema(
  {
    religion: {
      type: String,
      enum: ["Hinduism", "Buddhism", "Islam", "Sikhism", "Christianity"],
      required: true,
    },
    festivalName: { type: String, required: true },

    contentType: {
      type: String,
      required: true, // validation controller me handle hoga
    },

    title: { type: String, required: true },
    description: { type: String },
    fileUrl: { type: String }, // video, song, pdf, etc.
    festivalDate: { type: Date, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Story", storySchema);

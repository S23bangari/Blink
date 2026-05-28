import mongoose from "mongoose";

const DestinationSchema = new mongoose.Schema(
  {
    // DESTINATION NAME
    name: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    // DESCRIPTION OF THE DESTINATION
    description: {
      type: String,
      required: true,
    },
    // CATEGORY OF THE DESTINATION
    category: {
      type: String,
      enum: ["international", "domestic"],
      required: true,
    },
    // Images RELATED TO THE DESTINATION
    images: [
      {
        type: String,
        required: true,
      },
    ],
    //SLUG FOR THE DESTINATION
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    // TRIP FAQ
    tripFaqs: [
      {
        question: {
          type: String,
          required: true,
        },
        answer: {
          type: String,
          required: true,
        },
      },
    ],
    // PACKAGE STATUS
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Destination ||
  mongoose.model("Destination", DestinationSchema);

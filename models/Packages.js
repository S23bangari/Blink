import mongoose from "mongoose";

const PackagesSchema = new mongoose.Schema({
  //DESTINATION
  destination: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Destination",
    required: true,
  },

  // PACKAGE NAME
  name: {
    type: String,
    required: true,
    unique: true,
  },
  // Images RELATED TO THE PACKAGE
  images: [
    {
      type: String,
      required: true,
    },
  ],
  // PACKAGE DESCRIPTION
  description: {
    type: String,
    required: true,
  },

  // SLUG FOR THE PACKAGE
  slug: {
    type: String,
    unique: true,
    required: true,
  },

  // PACKAGE DETAILS
  duration: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  originalPrice: {
    type: Number,
  },
  discount: {
    type: Number,
  },

  // ITINERARY
  itnerary: [
    {
      day: {
        type: Number,
        required: true,
      },
      title:{
        type: String,
        required: true,
      },
      activities: {
        type: String,
        required: true,
      },
    },
  ],

  inclusions: [
    {
      type: String,
      required: true,
    },
  ],

  exclusions: [
    {
      type: String,
      required: true,
    },
  ],

  thingsToPack: [
    {
      type: String,
      required: true,
    },
  ],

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
  // PACKAGE TYPE
  destinationType: {
    type: String,
    enum: ["international", "domestic"],
    required: true,
  },

  packageType: {
    type: [String],
    enum: ["upcoming", "honeymoon","island", "adventure", "nature", "beach", "wildlife", "hill-station", "romantic"],
    required: true,
  },
  // PACKAGE STATUS
  isActive: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });


// Adding Indexes for better query performance
PackagesSchema.index({ destination: 1 });


export default mongoose.models.Packages || mongoose.model("Packages", PackagesSchema);

import mongoose from "mongoose";

const HeroSlideSchema = new mongoose.Schema({
  img: {
    type: String,
    required: true,
  },
  destination: {
    type: String,
    required: true,
  },
  tagLine: {
    type: String,
    required: true,
  },
  description:{
    type: String,
    required: true,
  },
  redirectUrl: {
    type: String,
    required: true,
  },
});

export default mongoose.models.HeroSlide || mongoose.model("HeroSlide", HeroSlideSchema);
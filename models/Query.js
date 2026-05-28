import mongoose from "mongoose";

const QuerySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please provide a valid email"],
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      minlength: [10, "Message must be at least 10 characters"],
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: function(v) {
          return /^[0-9]{10}$/.test(v);
        },
        message: "Phone number must be 10 digits"
      }
    },
    trip: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
    strict: true,
  }
);

// Add index for email to prevent duplicates and improve query performance
QuerySchema.index({ email: 1 });
QuerySchema.index({ createdAt: -1 });

export default mongoose.models.Query || mongoose.model("Query", QuerySchema);

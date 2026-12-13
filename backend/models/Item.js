import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Item title is required"],
      trim: true,
    },
    type: {
      type: String,
      enum: ["Lost", "Found"],
      required: [true, "Type must be Lost or Found"],
    },
    category: {
      type: String,
      default: "General",
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    contactInfo: {
      type: String,
      required: [true, "Contact info is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: ["Open", "Claimed"],
      default: "Open",
    },
  },
  { timestamps: true }
);

const Item = mongoose.model("Item", itemSchema);

export default Item;
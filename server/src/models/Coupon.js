import mongoose from "mongoose";

const couponSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    percentOff: { type: Number, required: true, min: 1, max: 90 },
    active: { type: Boolean, default: true },
    expiresAt: { type: Date, required: true },
    minOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Coupon = mongoose.model("Coupon", couponSchema);

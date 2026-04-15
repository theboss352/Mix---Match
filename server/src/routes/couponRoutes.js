import { Router } from "express";
import { Coupon } from "../models/Coupon.js";

const router = Router();

router.post("/validate", async (req, res) => {
  const { code = "", subtotal = 0 } = req.body || {};
  const normalizedCode = String(code).trim().toUpperCase();

  if (!normalizedCode) {
    return res.status(400).json({ message: "Coupon code is required." });
  }

  const coupon = await Coupon.findOne({ code: normalizedCode, active: true });

  if (!coupon) {
    return res.status(404).json({ message: "Coupon not found or inactive." });
  }

  if (coupon.expiresAt.getTime() < Date.now()) {
    return res.status(400).json({ message: "Coupon is expired." });
  }

  const numericSubtotal = Number(subtotal) || 0;
  if (numericSubtotal < coupon.minOrder) {
    return res.status(400).json({
      message: `Minimum order for this coupon is $${coupon.minOrder.toFixed(2)}.`,
    });
  }

  const discount = Number((numericSubtotal * (coupon.percentOff / 100)).toFixed(2));

  return res.json({
    code: coupon.code,
    percentOff: coupon.percentOff,
    discount,
  });
});

export default router;

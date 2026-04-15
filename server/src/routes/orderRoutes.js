import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { Order } from "../models/Order.js";

const router = Router();

router.use(authMiddleware);

router.get("/", async (req, res) => {
  const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 }).lean();
  return res.json({ orders });
});

router.post("/", async (req, res) => {
  const {
    items = [],
    address = {},
    couponCode = "",
    subtotalBeforeDiscount = 0,
    productsDiscount = 0,
    couponDiscount = 0,
    total = 0,
  } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Order items are required." });
  }

  const requiredAddress = ["fullName", "phone", "country", "city", "area", "street", "building"];
  const hasMissingAddress = requiredAddress.some((field) => !String(address[field] || "").trim());

  if (hasMissingAddress) {
    return res.status(400).json({ message: "Shipping address is incomplete." });
  }

  const order = await Order.create({
    userId: req.user._id,
    items,
    address,
    couponCode: String(couponCode || "").toUpperCase(),
    subtotalBeforeDiscount: Number(subtotalBeforeDiscount) || 0,
    productsDiscount: Number(productsDiscount) || 0,
    couponDiscount: Number(couponDiscount) || 0,
    total: Number(total) || 0,
  });

  return res.status(201).json({ order });
});

export default router;

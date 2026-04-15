import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { connectDatabase } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import couponRoutes from "./routes/couponRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import { Coupon } from "./models/Coupon.js";

const app = express();

const allowedOrigins = [
  env.clientOrigin,
  "http://localhost:5173",
  "http://localhost:5174",
];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) {
        return callback(null, true);
      }

      const isAllowed =
        allowedOrigins.includes(origin) ||
        origin.endsWith(".vercel.app") ||
        origin.endsWith(".netlify.app");

      if (isAllowed) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json());

app.get("/api/health", (_, res) => {
  res.json({ ok: true, service: "mix-and-match-api" });
});

app.use("/api/auth", authRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/orders", orderRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

let bootstrapPromise;

async function seedCoupons() {
  const coupons = [
    {
      code: "LUXE10",
      percentOff: 10,
      minOrder: 100,
      expiresAt: new Date("2027-01-01T00:00:00.000Z"),
      active: true,
    },
    {
      code: "GOLD20",
      percentOff: 20,
      minOrder: 180,
      expiresAt: new Date("2027-01-01T00:00:00.000Z"),
      active: true,
    },
  ];

  for (const coupon of coupons) {
    await Coupon.updateOne({ code: coupon.code }, { $set: coupon }, { upsert: true });
  }
}

export async function ensureAppReady() {
  if (!bootstrapPromise) {
    bootstrapPromise = (async () => {
      await connectDatabase();
      await seedCoupons();
    })();
  }

  await bootstrapPromise;
}

export async function startServer() {
  await ensureAppReady();

  return app.listen(env.port, () => {
    console.log(`API running on http://localhost:${env.port}`);
  });
}

export { app };

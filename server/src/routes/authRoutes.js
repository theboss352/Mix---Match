import { Router } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { createToken } from "../utils/auth.js";

const router = Router();

router.post("/register", async (req, res) => {
  const { fullName = "", username = "", email = "", password = "" } = req.body || {};

  if (!fullName.trim() || !username.trim() || !email.trim() || !password.trim()) {
    return res.status(400).json({ message: "All fields are required." });
  }

  if (String(password).trim().length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters." });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const normalizedUsername = String(username).trim().toLowerCase();

  const existing = await User.findOne({
    $or: [{ email: normalizedEmail }, { username: normalizedUsername }],
  });

  if (existing) {
    return res.status(409).json({ message: "Email or username already exists." });
  }

  const passwordHash = await bcrypt.hash(String(password).trim(), 10);

  const user = await User.create({
    fullName: String(fullName).trim(),
    username: normalizedUsername,
    email: normalizedEmail,
    passwordHash,
  });

  const token = createToken(user);

  return res.status(201).json({
    token,
    user: {
      id: user._id,
      fullName: user.fullName,
      username: user.username,
      email: user.email,
    },
  });
});

router.post("/login", async (req, res) => {
  const { emailOrUsername = "", password = "" } = req.body || {};
  const identity = String(emailOrUsername).trim().toLowerCase();

  if (!identity || !String(password).trim()) {
    return res.status(400).json({ message: "Credentials are required." });
  }

  const user = await User.findOne({
    $or: [{ email: identity }, { username: identity }, { fullName: new RegExp(`^${identity}$`, "i") }],
  });

  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  const validPassword = await bcrypt.compare(String(password).trim(), user.passwordHash);

  if (!validPassword) {
    return res.status(401).json({ message: "Wrong password." });
  }

  const token = createToken(user);

  return res.json({
    token,
    user: {
      id: user._id,
      fullName: user.fullName,
      username: user.username,
      email: user.email,
    },
  });
});

router.get("/me", authMiddleware, async (req, res) => {
  return res.json({
    user: {
      id: req.user._id,
      fullName: req.user.fullName,
      username: req.user.username,
      email: req.user.email,
    },
  });
});

export default router;

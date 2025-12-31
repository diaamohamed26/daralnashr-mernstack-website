import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already used" });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({
      name,
      email,
      password: hashed,
      avatar: req.file ? `uploads/avatars/${req.file.filename}` : undefined
    });
    await user.save();

    const userObj = user.toObject();
    if (userObj.avatar) userObj.avatar = `${req.protocol}://${req.get("host")}/${userObj.avatar}`;

    res.status(201).json({ token: generateToken(user._id), user: userObj });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const userObj = user.toObject();
    if (userObj.avatar) userObj.avatar = `${req.protocol}://${req.get("host")}/${userObj.avatar}`;

    res.json({ token: generateToken(user._id), user: userObj });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getProfile = async (req, res) => {
  try {
    if (!req.user) return res.status(404).json({ message: "User not found" });
    const userObj = req.user.toObject();
    if (userObj.avatar) userObj.avatar = `${req.protocol}://${req.get("host")}/${userObj.avatar}`;
    res.json(userObj);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const { name, email, password } = req.body;
    if (name) user.name = name;
    if (email) user.email = email;
    if (password) user.password = await bcrypt.hash(password, 10);
    if (req.file) user.avatar = `uploads/avatars/${req.file.filename}`;

    await user.save();

    const userObj = user.toObject();
    if (userObj.avatar) userObj.avatar = `${req.protocol}://${req.get("host")}/${userObj.avatar}`;

    res.json({ message: "Profile updated", user: userObj });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

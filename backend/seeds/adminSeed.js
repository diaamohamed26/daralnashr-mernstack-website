import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    const adminEmail = "diaamazize98@gmail.com";

    const adminExists = await User.findOne({ email: adminEmail });
    if (adminExists) {
      console.log("❌ Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash("diaa123", 10);

    await User.create({
      name: "DiaaAdmin",
      email: adminEmail,
      password: hashedPassword,
      role: "admin",
      avatar: "",
    });

    console.log("✅ Admin created successfully");
    console.log("Email: admin@site.com");
    console.log("Password: Admin@123");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedAdmin();

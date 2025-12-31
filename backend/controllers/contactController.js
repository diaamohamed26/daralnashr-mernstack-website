import Contact from "../models/Contact.js";

// @desc    Send contact message (Public)
export const sendContactMessage = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const contact = await Contact.create({ name, email, message });

    res.status(201).json({
      message: "Message sent successfully",
      contact,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all messages (Admin)
export const getAllMessages = async (req, res, next) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(messages);
  } catch (error) {
    next(error);
  }
};

export const uploadAvatar = (req, res) => {
  if (!req.file) return res.status(400).json({ msg: "No file uploaded" });
  res.json({ path: req.file.path });
};

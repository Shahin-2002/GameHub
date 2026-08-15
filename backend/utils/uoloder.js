const path = require("path");
const crypto = require("crypto");
const multer = require("multer");
const fs = require("fs");

module.exports = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "..", "public", "games", "covers");
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const hashedFileName = crypto.createHash("sha256").update(file.originalname + uniqueSuffix).digest("hex");
    const ext = path.extname(file.originalname);
    cb(null, hashedFileName + ext);
  },
});
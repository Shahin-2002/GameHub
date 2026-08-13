const path = require("path");
const crypto = require("crypto");
const multer = require("multer");



module.exports = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "..", "public", "games", "covers"));
    },
    filename: (req, file, cb) => {
        // const fileName = Date.now() + String(Math.random() * 9999);
        const hashedFileName = crypto.createHash("sha256").update(file.originalname).digest("hex");
        const ext = path.extname(file.originalname);
        cb(null, hashedFileName + ext);
    },
})
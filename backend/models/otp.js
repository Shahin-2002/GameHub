const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      index: true,
    },
    code: {
      type: String,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      expires: 120, // منقضی شدن خودکار پس از ۲ دقیقه (۱۲۰ ثانیه)
    },
  }
);

module.exports = mongoose.model("Otp", otpSchema);

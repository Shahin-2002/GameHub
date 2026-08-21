const mongoose = require("mongoose");

const visitLogSchema = new mongoose.Schema(
  {
    path: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    ip: {
      type: String,
      default: "unknown",
      index: true,
    },
    userAgent: {
      type: String,
      default: "",
    },
    referrer: {
      type: String,
      default: "",
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// ایجاد ایندکس روی createdAt برای کوئری‌های سریع بازه‌های زمانی
visitLogSchema.index({ createdAt: -1 });
visitLogSchema.index({ path: 1, ip: 1, createdAt: -1 });

const VisitLog = mongoose.model("VisitLog", visitLogSchema);

module.exports = VisitLog;

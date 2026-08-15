const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    body: {
      type: String,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    game: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Game",
      required: true,
    },
    // امتیاز کاربر به بازی (از ۱۰)
    score: {
      type: Number,
      min: 1,
      max: 10,
      default: 9,
    },
    // آیا این کامنت یک پاسخ است یا کامنت اصلی؟
    isAnswer: {
      type: Boolean,
      default: false,
    },
    // اتصال به کامنت اصلی
    mainComment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment",
      default: null,
    },
    // وضعیت تایید ادمین
    isAccepted: {
      type: Number,
      default: 0, // 0=در انتظار، 1=تایید شده، -1=رد شده
    },
    // آیا حاوی اسپویل داستانی است؟
    isSpoiler: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Comment", schema);

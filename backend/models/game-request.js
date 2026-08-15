const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    platform: {
      type: String,
      default: "PC",
    },
    requestType: {
      type: String,
      enum: ["review", "specs", "guide", "crack"],
      default: "review",
    },
    requestTypeLabel: {
      type: String,
      default: "نقد و بررسی کامل تخصصی",
    },
    email: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
      default: null,
    },
    userName: {
      type: String,
      default: "کاربر مهمان",
    },
    votes: {
      type: Number,
      default: 1,
    },
    voters: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed", "rejected"],
      default: "pending",
    },
    adminNote: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("GameRequest", schema);

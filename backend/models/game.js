const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    tagline: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      required: true,
    },
    shortDescription: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    gallery: {
      type: [String],
      default: [],
    },
    trailer: {
      type: String,
      default: "",
    },
    genres: {
      type: [String],
      required: true,
    },
    platforms: {
      type: [String],
      required: true,
    },
    publisher: {
      type: String,
      default: "",
    },
    developer: {
      type: String,
      default: "",
    },
    engine: {
      type: String,
      default: "",
    },
    releaseDate: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      default: 0,
    },
    // نمره منتقدین (نمره کلی)
    ratingAverage: {
      type: Number,
      default: 8.5,
    },
    // نمره اختصاصی تیم گیم‌هاب
    siteScore: {
      type: Number,
      default: 9.0,
    },
    // نمره متارنک / متاکریتیک (از ۱۰۰)
    metaScore: {
      type: Number,
      default: 88,
    },
    // تفکیک نمرات ۴ گانه (گرافیک، گیم‌پلی، داستان، صداگذاری)
    scoreBreakdown: {
      graphics: { type: Number, default: 8.5 },
      gameplay: { type: Number, default: 8.5 },
      story: { type: Number, default: 8.5 },
      soundtrack: { type: Number, default: 8.5 },
    },
    pros: {
      type: [String],
      default: [],
    },
    cons: {
      type: [String],
      default: [],
    },
    verdict: {
      type: String,
      default: "",
    },
    commentCount: {
      type: Number,
      default: 0,
    },
    ratingCount: {
      type: Number,
      default: 1,
    },
    status: {
      type: String,
      enum: ["coming-soon", "released", "early-access"],
      default: "released",
    },
    href: {
      type: String,
      default: "",
    },
    systemRequirements: {
      minimum: {
        os: { type: String, default: "Windows 10 64-bit" },
        cpu: { type: String, default: "" },
        ram: { type: String, default: "8 GB RAM" },
        gpu: { type: String, default: "" },
        storage: { type: String, default: "" },
      },
      recommended: {
        os: { type: String, default: "Windows 11 64-bit" },
        cpu: { type: String, default: "" },
        ram: { type: String, default: "16 GB RAM" },
        gpu: { type: String, default: "" },
        storage: { type: String, default: "" },
      },
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: false,
      default: null,
    },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

schema.virtual("comments", {
  ref: "Comment",
  localField: "_id",
  foreignField: "game",
});

module.exports = mongoose.model("Game", schema);

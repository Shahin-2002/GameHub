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
      required: true,
    },
    developer: {
      type: String,
      required: true,
    },
    releaseDate: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    ratingAverage: {
      type: Number,
      required: true,
    },
    commentCount: {
      type: Number,
      required: true,
    },
    ratingCount: {
      type: Number,
      required: true,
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
      minimum: String,
      recommended: String,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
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

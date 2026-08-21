const gameModel = require("../../models/game");
const commentModel = require("../../models/comment");
const categoryModel = require("../../models/category");
const userModel = require("../../models/user");
const mongoose = require("mongoose");

exports.getAll = async (req, res) => {
  try {
    const games = await gameModel
      .find()
      .populate("category", "title")
      .populate("creator", "name username email")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json(games);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.getOne = async (req, res) => {
  try {
    const { id } = req.params;
    let query = {};
    if (mongoose.Types.ObjectId.isValid(id)) {
      query = { _id: id };
    } else {
      query = { slug: id };
    }

    let game = await gameModel
      .findOne(query)
      .populate("creator", "name username email")
      .lean();

    if (!game && !mongoose.Types.ObjectId.isValid(id)) {
      try {
        game = await gameModel
          .findOne({ slug: decodeURIComponent(id) })
          .populate("creator", "name username email")
          .lean();
      } catch {}
    }

    if (!game) {
      return res.status(404).json({ message: "بازی مورد نظر یافت نشد" });
    }

    if (game.category) {
      try {
        const cat = await categoryModel.findById(game.category).select("title name").lean();
        game.category = cat;
      } catch {}
    }

    const comments = await commentModel
      .find({ game: game._id, isAccepted: 1 })
      .populate("user", "name username avatar")
      .sort({ createdAt: -1 })
      .lean();

    game.comments = comments || [];
    game.commentCount = comments.length;

    return res.status(200).json(game);
  } catch (err) {
    console.error("Error in catalog getOne:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const {
      title,
      slug,
      tagline,
      description,
      shortDescription,
      gallery,
      trailer,
      genres,
      platforms,
      publisher,
      developer,
      engine,
      releaseDate,
      price,
      ratingAverage,
      siteScore,
      metaScore,
      scoreBreakdown,
      pros,
      cons,
      verdict,
      commentCount,
      ratingCount,
      status,
      href,
      systemRequirements,
      category,
    } = req.body;

    // استخراج فایل کاور اصلی
    let imageName = "default-game.jpg";
    if (req.files && req.files["image"] && req.files["image"][0]) {
      imageName = req.files["image"][0].filename;
    } else if (req.file) {
      imageName = req.file.filename;
    }

    // استخراج فایل‌های آپلود شده اسکرین‌شات
    let parsedGallery = [];
    if (req.files && req.files["gallery"] && req.files["gallery"].length > 0) {
      parsedGallery = req.files["gallery"].map((f) => f.filename);
    } else if (gallery) {
      if (typeof gallery === "string") {
        try {
          parsedGallery = JSON.parse(gallery);
        } catch {
          parsedGallery = gallery.split(",").map((s) => s.trim()).filter(Boolean);
        }
      } else if (Array.isArray(gallery)) {
        parsedGallery = gallery;
      }
    }

    // پارس کردن پلتفرم‌ها
    let parsedPlatforms = platforms;
    if (typeof platforms === "string") {
      try {
        parsedPlatforms = JSON.parse(platforms);
      } catch {
        parsedPlatforms = platforms.split(",").map((s) => s.trim()).filter(Boolean);
      }
    }
    if (!Array.isArray(parsedPlatforms) || parsedPlatforms.length === 0) {
      parsedPlatforms = ["PC"];
    }

    // پارس کردن ژانرها
    let parsedGenres = genres;
    if (typeof genres === "string") {
      try {
        parsedGenres = JSON.parse(genres);
      } catch {
        parsedGenres = genres.split(",").map((s) => s.trim()).filter(Boolean);
      }
    }
    if (!Array.isArray(parsedGenres) || parsedGenres.length === 0) {
      parsedGenres = ["اکشن"];
    }

    // پارس کردن نقاط قوت و ضعف
    let parsedPros = pros;
    if (typeof pros === "string") {
      try {
        parsedPros = JSON.parse(pros);
      } catch {
        parsedPros = pros.split("\n").map((s) => s.trim()).filter(Boolean);
      }
    }

    let parsedCons = cons;
    if (typeof cons === "string") {
      try {
        parsedCons = JSON.parse(cons);
      } catch {
        parsedCons = cons.split("\n").map((s) => s.trim()).filter(Boolean);
      }
    }

    // پارس سیستم مورد نیاز
    let parsedSpecs = systemRequirements;
    if (typeof systemRequirements === "string") {
      try {
        parsedSpecs = JSON.parse(systemRequirements);
      } catch {
        parsedSpecs = {
          minimum: { os: "Windows 10 64-bit", cpu: "Intel Core i5", ram: "8 GB RAM", gpu: "GTX 1060", storage: "50 GB SSD" },
          recommended: { os: "Windows 11 64-bit", cpu: "Intel Core i7", ram: "16 GB RAM", gpu: "RTX 3060", storage: "50 GB SSD" },
        };
      }
    }

    // پارس تفکیک نمرات
    let parsedScoreBreakdown = scoreBreakdown;
    if (typeof scoreBreakdown === "string") {
      try {
        parsedScoreBreakdown = JSON.parse(scoreBreakdown);
      } catch {
        parsedScoreBreakdown = { graphics: 8.5, gameplay: 8.5, story: 8.5, soundtrack: 8.5 };
      }
    }

    const game = await gameModel.create({
      title,
      slug: slug || title.toLowerCase().replace(/[^a-zA-Z0-9-]/g, "-").replace(/--+/g, "-"),
      tagline: tagline || "",
      creator: req.user._id,
      description: description || shortDescription || title,
      shortDescription: shortDescription || description?.slice(0, 150) || title,
      image: imageName,
      gallery: parsedGallery,
      trailer: trailer || "",
      genres: parsedGenres,
      platforms: parsedPlatforms,
      publisher: publisher || "نامشخص",
      developer: developer || "نامشخص",
      engine: engine || "",
      releaseDate: releaseDate || new Date().toISOString().split("T")[0],
      price: price ? Number(price) : 0,
      ratingAverage: ratingAverage ? Number(ratingAverage) : 8.5,
      siteScore: siteScore ? Number(siteScore) : 9.0,
      metaScore: metaScore ? Number(metaScore) : 88,
      scoreBreakdown: parsedScoreBreakdown || { graphics: 8.5, gameplay: 8.5, story: 8.5, soundtrack: 8.5 },
      pros: Array.isArray(parsedPros) ? parsedPros : [],
      cons: Array.isArray(parsedCons) ? parsedCons : [],
      verdict: verdict || "",
      commentCount: commentCount ? Number(commentCount) : 0,
      ratingCount: ratingCount ? Number(ratingCount) : 1,
      status: status || "released",
      href: href || "",
      systemRequirements: parsedSpecs,
      category: category || null,
    });

    const maingame = await gameModel
      .findById(game._id)
      .populate("creator", "-password")
      .populate("category", "title");

    return res.status(201).json({ game: maingame });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: err.message || "Server error" });
  }
};

exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "شناسه بازی نامعتبر است" });
    }

    const removed = await gameModel.findByIdAndDelete(id);
    if (!removed) {
      return res.status(404).json({ message: "بازی یافت نشد" });
    }

    return res.status(200).json({ message: "بازی با موفقیت حذف شد" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "شناسه بازی نامعتبر است" });
    }

    const existingGame = await gameModel.findById(id);
    if (!existingGame) {
      return res.status(404).json({ message: "بازی یافت نشد" });
    }

    const {
      title,
      slug,
      tagline,
      description,
      shortDescription,
      gallery,
      trailer,
      genres,
      platforms,
      publisher,
      developer,
      engine,
      releaseDate,
      price,
      ratingAverage,
      siteScore,
      metaScore,
      scoreBreakdown,
      pros,
      cons,
      verdict,
      status,
      href,
      systemRequirements,
      category,
    } = req.body;

    const updateData = {};

    if (title) updateData.title = title;
    if (slug) updateData.slug = slug;
    if (tagline !== undefined) updateData.tagline = tagline;
    if (description) updateData.description = description;
    if (shortDescription) updateData.shortDescription = shortDescription;
    if (publisher !== undefined) updateData.publisher = publisher;
    if (developer !== undefined) updateData.developer = developer;
    if (engine !== undefined) updateData.engine = engine;
    if (releaseDate) updateData.releaseDate = releaseDate;
    if (price !== undefined) updateData.price = Number(price);
    if (ratingAverage !== undefined) updateData.ratingAverage = Number(ratingAverage);
    if (siteScore !== undefined) updateData.siteScore = Number(siteScore);
    if (metaScore !== undefined) updateData.metaScore = Number(metaScore);
    if (status) updateData.status = status;
    if (trailer !== undefined) updateData.trailer = trailer;
    if (verdict !== undefined) updateData.verdict = verdict;
    if (href !== undefined) updateData.href = href;
    if (category !== undefined) updateData.category = category || null;

    // کاور در صورت آپلود فایل جدید
    if (req.files && req.files["image"] && req.files["image"][0]) {
      updateData.image = req.files["image"][0].filename;
    } else if (req.file) {
      updateData.image = req.file.filename;
    }

    // گالری در صورت آپلود فایل‌های جدید یا ارسال لیست موجود
    let parsedGallery = existingGame.gallery || [];
    if (req.files && req.files["gallery"] && req.files["gallery"].length > 0) {
      const newFiles = req.files["gallery"].map((f) => f.filename);
      // اضافه کردن تصاویر جدید به گالری
      parsedGallery = [...parsedGallery, ...newFiles];
    } else if (gallery) {
      try {
        parsedGallery = typeof gallery === "string" ? JSON.parse(gallery) : gallery;
      } catch {}
    }
    updateData.gallery = parsedGallery;

    // پارس پلتفرم‌ها
    if (platforms) {
      try {
        updateData.platforms = typeof platforms === "string" ? JSON.parse(platforms) : platforms;
      } catch {
        updateData.platforms = platforms;
      }
    }

    // پارس ژانرها
    if (genres) {
      try {
        updateData.genres = typeof genres === "string" ? JSON.parse(genres) : genres;
      } catch {
        updateData.genres = genres;
      }
    }

    // پارس نقاط قوت و ضعف
    if (pros !== undefined) {
      try {
        updateData.pros = typeof pros === "string" ? JSON.parse(pros) : pros;
      } catch {
        updateData.pros = pros;
      }
    }

    if (cons !== undefined) {
      try {
        updateData.cons = typeof cons === "string" ? JSON.parse(cons) : cons;
      } catch {
        updateData.cons = cons;
      }
    }

    // پارس تفکیک نمرات
    if (scoreBreakdown) {
      try {
        updateData.scoreBreakdown = typeof scoreBreakdown === "string" ? JSON.parse(scoreBreakdown) : scoreBreakdown;
      } catch {
        updateData.scoreBreakdown = scoreBreakdown;
      }
    }

    // پارس سخت‌افزار
    if (systemRequirements) {
      try {
        updateData.systemRequirements = typeof systemRequirements === "string" ? JSON.parse(systemRequirements) : systemRequirements;
      } catch {
        updateData.systemRequirements = systemRequirements;
      }
    }

    const updatedGame = await gameModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .populate("category", "title")
      .populate("creator", "name username email");

    return res.status(200).json({ message: "بازی با موفقیت ویرایش شد", game: updatedGame });
  } catch (err) {
    console.error("Error in catalog update:", err);
    return res.status(500).json({ message: err.message || "Server error" });
  }
};

exports.getStats = async (req, res) => {
  try {
    const VisitLog = require("../../models/visit-log");
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const [gamesCount, commentsCount, usersCount, allGames, monthlyVisits, totalVisits] = await Promise.all([
      gameModel.countDocuments(),
      commentModel.countDocuments({ isAccepted: 1 }),
      userModel.countDocuments(),
      gameModel.find().select("ratingAverage siteScore").lean(),
      VisitLog.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }).catch(() => 0),
      VisitLog.countDocuments().catch(() => 0),
    ]);

    // محاسبه میانگین امتیاز رضایت
    let averageScore = 9.2;
    if (allGames.length > 0) {
      const total = allGames.reduce((acc, g) => acc + (Number(g.siteScore) || Number(g.ratingAverage) || 8.5), 0);
      averageScore = Number((total / allGames.length).toFixed(1));
    }

    return res.status(200).json({
      gamesCount,
      commentsCount,
      usersCount,
      averageScore,
      monthlyVisits,
      totalVisits,
    });
  } catch (err) {
    console.error("Error in catalog getStats:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

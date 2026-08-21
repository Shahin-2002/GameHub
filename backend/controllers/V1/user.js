const User = require("../../models/user");
const BanUser = require("../../models/ban-phone");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

exports.banUser = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "شناسه کاربر نامعتبر است" });
  }

  const mainUser = await User.findById(id);

  if (!mainUser) {
    return res.status(404).json({ message: "کاربر یافت نشد" });
  }

  if (mainUser.role === 'ADMIN') {
    return res.status(403).json({ message: "امکان مسدود کردن مدیر سایت وجود ندارد" });
  }

  const userEmail = (mainUser.email || '').trim().toLowerCase();

  // بررسی وضعیت فعلی بن بر اساس ایمیل یا فلگ
  const isCurrentlyBanned = await BanUser.findOne({
    $or: [
      { email: userEmail },
      ...(mainUser.phone ? [{ phone: mainUser.phone }] : [])
    ]
  });

  if (isCurrentlyBanned || mainUser.isBanned) {
    // آن‌بن کردن کاربر (Unban)
    await BanUser.deleteMany({
      $or: [
        { email: userEmail },
        ...(mainUser.phone ? [{ phone: mainUser.phone }] : [])
      ]
    });
    mainUser.isBanned = false;
    await mainUser.save();

    return res.status(200).json({
      message: "ایمیل و حساب کاربر با موفقیت رفع مسدودیت (آن‌بن) شد",
      isBanned: false,
    });
  } else {
    // بن کردن کاربر (Ban)
    await BanUser.create({
      email: userEmail,
      phone: mainUser.phone || '',
    });
    mainUser.isBanned = true;
    await mainUser.save();

    return res.status(200).json({
      message: "ایمیل و حساب کاربر با موفقیت مسدود (بن) شد",
      isBanned: true,
    });
  }
};

exports.getAll = async (req, res) => {
  const users = await User.find().lean();
  const bannedRecords = await BanUser.find().lean();

  const bannedEmailSet = new Set(
    bannedRecords.map((b) => (b.email ? b.email.toLowerCase() : '')).filter(Boolean)
  );
  const bannedPhoneSet = new Set(
    bannedRecords.map((b) => b.phone).filter(Boolean)
  );

  const safeUsers = users.map(({ password, ...rest }) => {
    const emailKey = (rest.email || '').toLowerCase();
    const isBanned =
      Boolean(rest.isBanned) ||
      bannedEmailSet.has(emailKey) ||
      (rest.phone ? bannedPhoneSet.has(rest.phone) : false);

    return {
      ...rest,
      isBanned,
    };
  });

  return res.status(200).json({ users: safeUsers });
};

exports.removeUser = async (req, res) => {
  const isValidUserId = mongoose.Types.ObjectId.isValid(req.params.id);

  if (!isValidUserId) {
    return res.status(400).json({ message: "Invalid user id" });
  }

  try {
    const removedUser = await User.findByIdAndDelete(req.params.id);

    if (!removedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "User removed successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
};

exports.changeRole = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  const user = await User.findById(id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // تغییر نقش
  user.role = user.role === "ADMIN" ? "USER" : "ADMIN";
  await user.save();

  console.log("New role:", user.role);

  return res
    .status(200)
    .json({ message: `Role changed successfully to ${user.role}` });
};

exports.updateUser = async (req, res) => {
  const { name, email, phone, password, username, avatar } = req.body;

  try {
    let hashedPassword;

    // فقط اگر پسورد ارسال شده بود، هش کن
    if (password && password.trim()) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const updateFields = {};
    if (name) updateFields.name = name.trim();
    if (email) updateFields.email = email.trim();
    if (phone) updateFields.phone = phone.trim();
    if (username) updateFields.username = username.trim();
    if (avatar !== undefined) updateFields.avatar = avatar;
    if (hashedPassword) updateFields.password = hashedPassword;

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      updateFields,
      { new: true }
    )
      .select("-password")
      .populate("bookmarks")
      .lean();

    return res.status(200).json({
      message: "پروفایل کاربری با موفقیت به‌روزرسانی شد",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Error in updateUser:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// دریافت اطلاعات کامل و آمار داشبورد کاربر
exports.getUserDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    const user = await User.findById(userId)
      .select("-password")
      .populate({
        path: "bookmarks",
        populate: { path: "category", select: "title" },
      })
      .lean();

    if (!user) {
      return res.status(404).json({ message: "کاربر یافت نشد" });
    }

    const gameRequestModel = require("../../models/game-request");
    const commentModel = require("../../models/comment");

    // دریافت درخواست‌های بازی ثبت شده توسط کاربر
    const requests = await gameRequestModel
      .find({ user: userId })
      .sort({ createdAt: -1 })
      .lean();

    // دریافت نظرات ثبت شده توسط کاربر به همراه بازی مربوطه
    const comments = await commentModel
      .find({ user: userId })
      .populate("game", "title slug image siteScore")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      user,
      requests: requests || [],
      comments: comments || [],
      bookmarks: user.bookmarks || [],
      stats: {
        totalBookmarks: (user.bookmarks || []).length,
        totalRequests: (requests || []).length,
        totalComments: (comments || []).length,
      },
    });
  } catch (error) {
    console.error("Error in getUserDashboard:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// افزودن / حذف بازی از علاقه‌مندی‌ها (Bookmarks Toggle)
exports.toggleBookmark = async (req, res) => {
  try {
    const userId = req.user._id;
    const { gameId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(gameId)) {
      return res.status(400).json({ message: "شناسه بازی نامعتبر است" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "کاربر یافت نشد" });
    }

    if (!Array.isArray(user.bookmarks)) {
      user.bookmarks = [];
    }

    const isBookmarked = user.bookmarks.some((b) => b.toString() === gameId.toString());
    let bookmarked = false;

    if (isBookmarked) {
      user.bookmarks = user.bookmarks.filter((b) => b.toString() !== gameId.toString());
      bookmarked = false;
    } else {
      user.bookmarks.push(gameId);
      bookmarked = true;
    }

    await user.save();

    return res.status(200).json({
      message: bookmarked ? "بازی به لیست علاقه‌مندی‌ها اضافه شد" : "بازی از لیست علاقه‌مندی‌ها حذف شد",
      bookmarked,
      bookmarksCount: user.bookmarks.length,
    });
  } catch (error) {
    console.error("Error in toggleBookmark:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

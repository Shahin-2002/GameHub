const commentModel = require("../../models/comment");
const gameModel = require("../../models/game");
const mongoose = require("mongoose");

// ۱. ثبت نظر جدید یا پاسخ (Reply) توسط کاربر (با پشتیبانی از تگ اسپویل)
exports.create = async (req, res) => {
  try {
    const { body, gameId, score, isSpoiler, mainCommentId } = req.body;

    if (!body || !body.trim()) {
      return res.status(400).json({ message: "متن دیدگاه نمی‌تواند خالی باشد." });
    }

    if (!gameId || !mongoose.Types.ObjectId.isValid(gameId)) {
      return res.status(400).json({ message: "شناسه بازی نامعتبر است." });
    }

    const game = await gameModel.findById(gameId);
    if (!game) {
      return res.status(404).json({ message: "بازی مورد نظر یافت نشد." });
    }

    let isAnswer = false;
    let mainComment = null;

    if (mainCommentId && mongoose.Types.ObjectId.isValid(mainCommentId)) {
      const parentComment = await commentModel.findById(mainCommentId);
      if (parentComment) {
        isAnswer = true;
        mainComment = parentComment._id;
      }
    }

    const newComment = await commentModel.create({
      body: body.trim(),
      game: gameId,
      user: req.user._id,
      score: score ? Math.min(10, Math.max(1, Number(score))) : 9,
      isAccepted: 0, // در انتظار تایید ادمین
      isSpoiler: Boolean(isSpoiler),
      isAnswer: isAnswer,
      mainComment: mainComment,
    });

    const populated = await commentModel
      .findById(newComment._id)
      .populate("user", "name username avatar")
      .lean();

    return res.status(201).json({
      message: isAnswer
        ? "پاسخ شما با موفقیت ثبت شد و پس از تایید ادمین نمایش داده خواهد شد."
        : "دیدگاه شما با موفقیت ثبت شد و پس از بررسی و تایید ادمین منتشر خواهد شد.",
      comment: populated,
    });
  } catch (err) {
    console.error("Error in comment create:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ۲. دریافت تمام نظرات تایید شده یک بازی با ساختار درختی تو در تو نامحدود (Recursive Threaded Comments)
exports.getGameComments = async (req, res) => {
  try {
    const { gameId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(gameId)) {
      return res.status(400).json({ message: "شناسه بازی نامعتبر است." });
    }

    // دریافت کلیه نظرات تایید شده
    const allComments = await commentModel
      .find({ game: gameId, isAccepted: 1 })
      .populate("user", "name username avatar")
      .sort({ createdAt: 1 })
      .lean();

    // تبدیل به ساختار درختی نامحدود (Recursive Tree)
    const commentMap = {};
    allComments.forEach((c) => {
      commentMap[c._id.toString()] = { ...c, replies: [] };
    });

    const rootComments = [];

    allComments.forEach((c) => {
      const commentId = c._id.toString();
      const parentId = c.mainComment ? c.mainComment.toString() : null;

      if (parentId && commentMap[parentId]) {
        commentMap[parentId].replies.push(commentMap[commentId]);
      } else {
        rootComments.push(commentMap[commentId]);
      }
    });

    // جدیدترین نظرات اصلی بالا قرار بگیرند
    rootComments.reverse();

    return res.status(200).json(rootComments || []);
  } catch (err) {
    console.error("Error in getGameComments:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ۳. دریافت تمام نظرات برای پنل ادمین (همه وضعیت‌ها با اطلاعات کامل اسپویل و پیام اصلی ریپلای شده)
exports.getAllForAdmin = async (req, res) => {
  try {
    const comments = await commentModel
      .find()
      .populate("user", "name username email avatar")
      .populate("game", "title slug image")
      .populate({
        path: "mainComment",
        select: "body score isSpoiler user createdAt",
        populate: {
          path: "user",
          select: "name username email",
        },
      })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json(comments || []);
  } catch (err) {
    console.error("Error in getAllForAdmin comments:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ۴. تغییر وضعیت تایید یا رد نظر توسط ادمین
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isAccepted } = req.body; // 1 = تایید، -1 = رد، 0 = در انتظار

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "شناسه دیدگاه نامعتبر است." });
    }

    const updated = await commentModel.findByIdAndUpdate(
      id,
      { isAccepted: Number(isAccepted) },
      { new: true }
    )
      .populate("user", "name username email")
      .populate("game", "title slug")
      .lean();

    if (!updated) {
      return res.status(404).json({ message: "دیدگاه یافت نشد." });
    }

    // به‌روزرسانی تعداد نظرات بازی در صورت تایید
    if (Number(isAccepted) === 1 && updated.game) {
      const approvedCount = await commentModel.countDocuments({
        game: updated.game._id || updated.game,
        isAccepted: 1,
      });
      await gameModel.findByIdAndUpdate(updated.game._id || updated.game, {
        commentCount: approvedCount,
      });
    }

    return res.status(200).json({
      message:
        Number(isAccepted) === 1
          ? "دیدگاه با موفقیت تایید و منتشر شد."
          : Number(isAccepted) === -1
          ? "دیدگاه رد شد."
          : "وضعیت دیدگاه تغییر کرد.",
      comment: updated,
    });
  } catch (err) {
    console.error("Error in updateStatus comment:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ۵. حذف نظر توسط ادمین
exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "شناسه دیدگاه نامعتبر است." });
    }

    const removed = await commentModel.findByIdAndDelete(id);
    if (!removed) {
      return res.status(404).json({ message: "دیدگاه یافت نشد." });
    }

    return res.status(200).json({ message: "دیدگاه با موفقیت حذف شد." });
  } catch (err) {
    console.error("Error in remove comment:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

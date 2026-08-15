const gameRequestModel = require("../../models/game-request");
const userModel = require("../../models/user");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");

// دریافت همه درخواست‌ها (مرتب شده بر اساس بیشترین آرا یا جدیدترین)
exports.getAll = async (req, res) => {
  try {
    const requests = await gameRequestModel
      .find()
      .populate("user", "name username email")
      .sort({ votes: -1, createdAt: -1 })
      .lean();

    return res.status(200).json(requests);
  } catch (err) {
    console.error("Error in gameRequest getAll:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ثبت درخواست جدید (توسط کاربر لاگین شده یا مهمان)
exports.create = async (req, res) => {
  try {
    const { title, platform, requestType, email, description } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "نام بازی الزامی است." });
    }

    let userId = null;
    let userName = "کاربر مهمان";

    // بررسی آیا توکن کاربر ارسال شده است
    const token = req.cookies?.token || (req.headers.authorization ? req.headers.authorization.split(" ")[1] : null);
    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.id).lean();
        if (user) {
          userId = user._id;
          userName = user.name || user.username || "کاربر گیم‌هاب";
        }
      } catch {}
    }

    const typeLabels = {
      review: "نقد و بررسی کامل تخصصی",
      specs: "سیستم مورد نیاز و بنچمارک سخت‌افزار",
      guide: "راهنمای مراحل و ترفندهای بازی",
      crack: "بررسی وضعیت کرک و دانلود",
    };

    const newRequest = await gameRequestModel.create({
      title: title.trim(),
      platform: platform || "PC",
      requestType: requestType || "review",
      requestTypeLabel: typeLabels[requestType] || "نقد و بررسی کامل تخصصی",
      email: email || "",
      description: description || "",
      user: userId,
      userName: userName,
      votes: 1,
      voters: userId ? [userId] : [],
      status: "pending",
    });

    return res.status(201).json({
      message: "درخواست با موفقیت ثبت شد",
      request: newRequest,
    });
  } catch (err) {
    console.error("Error in gameRequest create:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// رای دادن (Upvote / Like) به درخواست بازی - فقط کاربران لاگین شده
exports.vote = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "شناسه نامعتبر است" });
    }

    const request = await gameRequestModel.findById(id);
    if (!request) {
      return res.status(404).json({ message: "درخواست یافت نشد" });
    }

    const userId = req.user?._id;
    if (!userId) {
      return res.status(401).json({ message: "برای رای دادن باید وارد حساب کاربری خود شوید." });
    }

    if (!Array.isArray(request.voters)) {
      request.voters = [];
    }

    const hasVoted = request.voters.some((v) => v.toString() === userId.toString());
    let voted = false;

    if (hasVoted) {
      // لغو رای
      request.voters = request.voters.filter((v) => v.toString() !== userId.toString());
      request.votes = request.voters.length;
      voted = false;
    } else {
      // ثبت رای
      request.voters.push(userId);
      request.votes = request.voters.length;
      voted = true;
    }

    await request.save();

    return res.status(200).json({
      message: voted ? "رای شما با موفقیت ثبت شد." : "رای شما با موفقیت برداشته شد.",
      votes: request.votes,
      voted: voted,
      voters: request.voters,
      request: request,
    });
  } catch (err) {
    console.error("Error in gameRequest vote:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// به‌روزرسانی وضعیت توسط ادمین (در صف، در حال بررسی، منتشر شده، رد شده)
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminNote } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "شناسه نامعتبر است" });
    }

    const updateData = {};
    if (status) updateData.status = status;
    if (adminNote !== undefined) updateData.adminNote = adminNote;

    const updated = await gameRequestModel.findByIdAndUpdate(id, updateData, { new: true });
    if (!updated) {
      return res.status(404).json({ message: "درخواست یافت نشد" });
    }

    return res.status(200).json({
      message: "وضعیت درخواست با موفقیت به‌روز شد",
      request: updated,
    });
  } catch (err) {
    console.error("Error in gameRequest updateStatus:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// حذف درخواست توسط ادمین
exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "شناسه نامعتبر است" });
    }

    const removed = await gameRequestModel.findByIdAndDelete(id);
    if (!removed) {
      return res.status(404).json({ message: "درخواست یافت نشد" });
    }

    return res.status(200).json({ message: "درخواست با موفقیت حذف شد" });
  } catch (err) {
    console.error("Error in gameRequest remove:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

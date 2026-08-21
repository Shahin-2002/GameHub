const VisitLog = require("../../models/visit-log");
const Game = require("../../models/game");
const User = require("../../models/user");
const Comment = require("../../models/comment");
const jwt = require("jsonwebtoken");

// ثبت بازدید جدید با مکانیزم ضد اسپم رفرش (حداقل ۲ دقیقه بین ۲ بازدید از یک مسیر و یک آی‌پی)
exports.recordHit = async (req, res) => {
  try {
    const { path: rawPath, referrer } = req.body;
    if (!rawPath || typeof rawPath !== "string") {
      return res.status(400).json({ message: "Path is required" });
    }

    const path = rawPath.split("?")[0].trim() || "/";
    const ip =
      req.headers["x-forwarded-for"]?.split(",")[0] ||
      req.socket.remoteAddress ||
      "unknown";
    const userAgent = req.headers["user-agent"] || "";

    // استخراج اختیاری کاربر لاگین شده بدون رد درخواست
    let userId = null;
    try {
      const token = req.cookies?.token || (req.headers.authorization ? req.headers.authorization.split(" ")[1] : null);
      if (token && process.env.JWT_SECRET) {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded?.id) userId = decoded.id;
      }
    } catch {
      // ادامه بدون خطا
    }

    // بررسی بازدید تکراری در ۲ دقیقه گذشته برای این IP و مسیر
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
    const recentVisit = await VisitLog.findOne({
      path,
      ip,
      createdAt: { $gte: twoMinutesAgo },
    }).lean();

    if (!recentVisit) {
      await VisitLog.create({
        path,
        ip,
        userAgent,
        referrer: referrer || "",
        userId,
      });

      // اگر بازدید از صفحه یک بازی خاص است، ویو بازی هم ۱ واحد افزایش یابد
      if (path.startsWith("/games/") && path.length > 7) {
        const slugOrId = path.replace("/games/", "").trim();
        if (slugOrId && slugOrId !== "") {
          const isObjectId = /^[0-9a-fA-F]{24}$/.test(slugOrId);
          await Game.updateOne(
            isObjectId ? { _id: slugOrId } : { slug: slugOrId },
            { $inc: { viewsCount: 1 } }
          ).catch(() => {});
        }
      }
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// دریافت گزارش‌های آماری جامع مخصوص پنل ادمین
exports.getAnalyticsStats = async (req, res) => {
  try {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfYesterday = new Date(startOfToday.getTime() - 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(startOfToday.getTime() - 6 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(startOfToday.getTime() - 29 * 24 * 60 * 60 * 1000);

    // ۱. محاسبات پایه‌ای
    const [
      totalVisits,
      todayVisits,
      yesterdayVisits,
      totalUniqueIps,
      todayUniqueIps,
      totalUsers,
      totalGames,
      totalComments,
    ] = await Promise.all([
      VisitLog.countDocuments(),
      VisitLog.countDocuments({ createdAt: { $gte: startOfToday } }),
      VisitLog.countDocuments({ createdAt: { $gte: startOfYesterday, $lt: startOfToday } }),
      VisitLog.distinct("ip").then((ips) => ips.length),
      VisitLog.distinct("ip", { createdAt: { $gte: startOfToday } }).then((ips) => ips.length),
      User.countDocuments(),
      Game.countDocuments(),
      Comment.countDocuments(),
    ]);

    // ۲. پربازدیدترین صفحات
    const topPages = await VisitLog.aggregate([
      {
        $group: {
          _id: "$path",
          count: { $sum: 1 },
          uniqueVisitors: { $addToSet: "$ip" },
        },
      },
      {
        $project: {
          path: "$_id",
          count: 1,
          uniqueCount: { $size: "$uniqueVisitors" },
          _id: 0,
        },
      },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    // ۳. نمودار خطی روند بازدید ۷ روز اخیر
    const dailyTrendRaw = await VisitLog.aggregate([
      {
        $match: {
          createdAt: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt", timezone: "Asia/Tehran" },
          },
          visits: { $sum: 1 },
          uniqueVisitors: { $addToSet: "$ip" },
        },
      },
      {
        $project: {
          date: "$_id",
          visits: 1,
          uniqueVisits: { $size: "$uniqueVisitors" },
          _id: 0,
        },
      },
      { $sort: { date: 1 } },
    ]);

    // پر کردن روزهای خالی ۷ روز اخیر اگر بازدیدی نبوده
    const dailyTrend = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dateStr = d.toLocaleDateString("en-CA"); // YYYY-MM-DD
      const found = dailyTrendRaw.find((item) => item.date === dateStr);
      dailyTrend.push({
        date: dateStr,
        visits: found ? found.visits : 0,
        uniqueVisits: found ? found.uniqueVisits : 0,
      });
    }

    // ۴. جدیدترین بازدیدها (Live Activity)
    const recentHits = await VisitLog.find()
      .sort({ createdAt: -1 })
      .limit(12)
      .populate("userId", "name username email avatar")
      .lean();

    return res.status(200).json({
      summary: {
        totalVisits,
        todayVisits,
        yesterdayVisits,
        totalUniqueIps,
        todayUniqueIps,
        totalUsers,
        totalGames,
        totalComments,
      },
      topPages,
      dailyTrend,
      recentHits,
    });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

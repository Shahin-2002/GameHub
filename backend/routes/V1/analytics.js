const express = require("express");
const controller = require("../../controllers/V1/analytics");
const authMiddleware = require("../../middlewares/auth");
const isAdminMiddleware = require("../../middlewares/isAdmin");

const router = express.Router();

// ثبت بازدید عمومی از هر صفحه سایت (بدون نیاز به لاگین)
router.post("/hit", controller.recordHit);

// دریافت آمار تفکیکی و تحلیلی فقط برای مدیر سایت
router.get("/stats", authMiddleware, isAdminMiddleware, controller.getAnalyticsStats);

module.exports = router;

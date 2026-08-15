const express = require("express");
const router = express.Router();
const commentController = require("../../controllers/V1/comment");
const authMiddleware = require("../../middlewares/auth");
const isAdminMiddleware = require("../../middlewares/isAdmin");

// ثبت نظر جدید توسط کاربر لاگین شده
router.route("/").post(authMiddleware, commentController.create);

// دریافت نظرات برای پنل ادمین
router.route("/admin").get(authMiddleware, isAdminMiddleware, commentController.getAllForAdmin);

// دریافت نظرات تایید شده یک بازی
router.route("/game/:gameId").get(commentController.getGameComments);

// تایید یا رد نظر توسط ادمین
router.route("/:id/status").put(authMiddleware, isAdminMiddleware, commentController.updateStatus);

// حذف نظر توسط ادمین
router.route("/:id").delete(authMiddleware, isAdminMiddleware, commentController.remove);

module.exports = router;

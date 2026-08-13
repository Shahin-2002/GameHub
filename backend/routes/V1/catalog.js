const express = require("express");
const router = express.Router();
const multer = require("multer");
const multerStorage = require("../../utils/uoloder");
const catalogController = require("../../controllers/V1/catalog");
const authMiddleware = require("../../middlewares/auth");
const isAdminMiddleware = require("../../middlewares/isAdmin");


router
  .route("/")
  .post(
    multer({
      storage: multerStorage,
      limits: { fileSize: 5 * 1024 * 1024 },
    }).single("image"),
    authMiddleware,
    isAdminMiddleware,
    catalogController.create
  );

module.exports = router;

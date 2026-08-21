const express = require("express");
const router = express.Router();
const multer = require("multer");
const multerStorage = require("../../utils/uoloder");
const catalogController = require("../../controllers/V1/catalog");
const authMiddleware = require("../../middlewares/auth");
const isAdminMiddleware = require("../../middlewares/isAdmin");

const upload = multer({
  storage: multerStorage,
  limits: { fileSize: 10 * 1024 * 1024 },
});

router
  .route("/")
  .get(catalogController.getAll)
  .post(
    authMiddleware,
    isAdminMiddleware,
    upload.fields([
      { name: "image", maxCount: 1 },
      { name: "gallery", maxCount: 12 },
    ]),
    catalogController.create
  );

router.get("/stats", catalogController.getStats);

router
  .route("/:id")
  .get(catalogController.getOne)
  .delete(authMiddleware, isAdminMiddleware, catalogController.remove)
  .put(
    authMiddleware,
    isAdminMiddleware,
    upload.fields([
      { name: "image", maxCount: 1 },
      { name: "gallery", maxCount: 12 },
    ]),
    catalogController.update
  );

module.exports = router;

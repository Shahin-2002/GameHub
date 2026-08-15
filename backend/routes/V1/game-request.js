const express = require("express");
const router = express.Router();
const requestController = require("../../controllers/V1/game-request");
const authMiddleware = require("../../middlewares/auth");
const isAdminMiddleware = require("../../middlewares/isAdmin");

router
  .route("/")
  .get(requestController.getAll)
  .post(requestController.create);

router
  .route("/:id/vote")
  .put(authMiddleware, requestController.vote);

router
  .route("/:id/status")
  .put(authMiddleware, isAdminMiddleware, requestController.updateStatus);

router
  .route("/:id")
  .delete(authMiddleware, isAdminMiddleware, requestController.remove);

module.exports = router;

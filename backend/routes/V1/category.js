const express = require("express");
const router = express.Router();
const categoryController = require("../../controllers/V1/category");
const authMiddleware = require("../../middlewares/auth");
const isAdminMiddleware = require("../../middlewares/isAdmin");
const categorySchema = require("../../validators/category.validator");
const updateCategorySchema = require("../../validators/category-update.validator");

const validate = require("../../validators/validate");

router
  .route("/")
  .post(
    authMiddleware,
    isAdminMiddleware,
    validate(categorySchema),
    categoryController.create
  )
  .get(categoryController.getAll);

router
  .route("/:id")
  .delete(authMiddleware, isAdminMiddleware, categoryController.remove)
  .put(authMiddleware, isAdminMiddleware,validate(updateCategorySchema), categoryController.update);

module.exports = router;

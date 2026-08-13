const categoryModel = require("../../models/category");
const mongoose = require("mongoose");

exports.create = async (req, res) => {
  try {
    const newCategory = await categoryModel.create(req.body);

    return res.status(201).json({
      message: "دسته‌بندی با موفقیت ایجاد شد",
      data: newCategory,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "خطای داخلی سرور" });
  }
};

exports.getAll = async (req, res) => {
  const categories = await categoryModel.find().lean();

  return res.status(200).json(categories);
};

exports.remove = async (req, res) => {
    const {id} = req.params;

    const isValidId = mongoose.Types.ObjectId.isValid(id);

    if (!isValidId) {
        return res.status(400).json({message: "Invalid category id"});
    }

    const deleteCategory = await categoryModel.findByIdAndDelete(id);

    return res.status(200).json({message: "Category removed successfully"});
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;

    // 1️⃣ چک کردن معتبر بودن ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid category id" });
    }

    // 2️⃣ آپدیت دسته‌بندی
    const updatedCategory = await categoryModel.findByIdAndUpdate(
      id,
      req.body,
      { new: true } // داده بعد از آپدیت برگردد
    );

    // 3️⃣ اگر پیدا نشد
    if (!updatedCategory) {
      return res.status(404).json({ message: "Category not found" });
    }

    // 4️⃣ پاسخ موفق
    return res.status(200).json({
      message: "Category updated successfully",
      data: updatedCategory,
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

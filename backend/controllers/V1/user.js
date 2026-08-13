const User = require("../../models/user");
const BanUser = require("../../models/ban-phone");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

exports.banUser = async (req, res) => {
  const mainUser = await User.findOne({ _id: req.params.id }).lean();

  const banUserResult = await BanUser.create({ phone: mainUser.phone });

  if (banUserResult) {
    return res.status(200).json({ message: "User banned successfully" });
  }

  return res.status(500).json({ message: "Something went wrong" });
};

exports.getAll = async (req, res) => {
  const users = await User.find().lean();

  const safeUsers = users.map(({ password, ...rest }) => rest);

  return res.status(200).json({ users: safeUsers });
};

exports.removeUser = async (req, res) => {
  const isValidUserId = mongoose.Types.ObjectId.isValid(req.params.id);

  if (!isValidUserId) {
    return res.status(400).json({ message: "Invalid user id" });
  }

  try {
    const removedUser = await User.findByIdAndDelete(req.params.id);

    if (!removedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "User removed successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
};

exports.changeRole = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  const user = await User.findById(id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // تغییر نقش
  user.role = user.role === "ADMIN" ? "USER" : "ADMIN";
  await user.save();

  console.log("New role:", user.role);

  return res
    .status(200)
    .json({ message: `Role changed successfully to ${user.role}` });
};

exports.updateUser = async (req, res) => {
  const { name, email, phone, password, username } = req.body;

  try {
    let hashedPassword;

    // فقط اگر پسورد ارسال شده بود، هش کن
    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        name,
        email,
        phone,
        username,
        ...(password && { password: hashedPassword }),
      },
      { new: true }
    )
      .select("-password")
      .lean();

    return res.status(200).json({
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error" });
  }
};

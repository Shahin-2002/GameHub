const jwt = require("jsonwebtoken");
const User = require("../models/user");

module.exports = async (req, res, next) => {
  let token = req.cookies?.token;

  if (!token && req.headers.authorization) {
    const authHeader = req.headers.authorization.split(" ");
    if (authHeader.length === 2) {
      token = authHeader[1];
    }
  }

  if (!token) {
    return res.status(401).json({ message: "توکن احراز هویت یافت نشد" });
  }

  try {
    const jwtPayload = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findOne({ _id: jwtPayload.id }).lean();

    if (!user) {
      return res.status(401).json({ message: "کاربری با این مشخصات یافت نشد" });
    }

    if (user.isBanned) {
      return res.status(403).json({ message: "حساب کاربری شما مسدود شده است" });
    }

    const BanUser = require("../models/ban-phone");
    const isBannedRecord = await BanUser.findOne({
      $or: [
        { email: (user.email || '').toLowerCase() },
        ...(user.phone ? [{ phone: user.phone }] : [])
      ]
    });

    if (isBannedRecord) {
      return res.status(403).json({ message: "حساب کاربری شما مسدود شده است" });
    }

    Reflect.deleteProperty(user, "password");

    req.user = user;

    next();
  } catch (err) {
    return res.status(401).json({ message: "توکن نامعتبر یا منقضی شده است" });
  }
};

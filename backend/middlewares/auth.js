const jwt = require("jsonwebtoken");
const User = require("../models/user");

module.exports = async (req, res, next) => {
  const authHeader = req.headers.authorization?.split(" ");

  if (authHeader?.length !== 2) {
    return res.status(401).json({ message: "this is not a valid token"  });
  }

  const token = authHeader[1];

  try {
    const jwtPayload = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findOne({ _id: jwtPayload.id }).lean();

    Reflect.deleteProperty(user, "password");

    req.user = user;

    next();
  }catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};



const User = require("../../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const BanUser = require("../../models/ban-phone");

const {registerValidator} = require("../../validators/register");

exports.register = async (req, res) => {
  const validationResult = registerValidator(req.body);

  if (validationResult !== true) {
    return res.status(422).json(validationResult);
  }

  const { username, name, email, password, phone } = req.body;

  const isUserExist = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserExist) {
    return res.status(409).json({ message: "User already exist" });
  }

  const isUserBanned = await BanUser.findOne({ phone });

  if (isUserBanned) {
    return res.status(409).json({ message: "User is banned" });
  }

  const countOfUsers = await User.countDocuments();

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    username,
    name,
    email,
    password: hashedPassword,
    phone,
    role: countOfUsers === 0 ? "ADMIN" : "USER",
  });

  const userObject = user.toObject();
  delete userObject.password;

  const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "30 day",
  });

  res.status(201).json({ user : userObject, accessToken , message: "User created" });
};
exports.login = async (req, res) => {

  const {identifier , password} = req.body;

  const user = await User.findOne({ $or: [{ username: identifier }, { email: identifier }] });

  if (!user) {
    return res.status(404).json({ message: "User with this email or username not found" });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid password" });
  }

  const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "30 day",
  });

  res.status(200).json({ accessToken, message: "Login successful" });
};
exports.me = async (req, res) => {
  res.send("me");
};

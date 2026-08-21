const User = require("../../models/user");
const Otp = require("../../models/otp");
const BanUser = require("../../models/ban-phone");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { sendOtpEmail } = require("../../utils/mailer");

const { registerValidator } = require("../../validators/register");

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 30 * 24 * 60 * 60 * 1000, // 30 روز
};

/**
 * ارسال کد تایید یک‌بار مصرف OTP به ایمیل جهت ثبت‌نام
 */
exports.sendOtp = async (req, res) => {
  const { email, username, phone } = req.body;

  if (!email) {
    return res.status(400).json({ message: "ایمیل الزامی است" });
  }

  // بررسی عدم وجود قبلی کاربر
  if (username || email) {
    const isUserExist = await User.findOne({
      $or: [{ username: username || "" }, { email: email || "" }],
    });

    if (isUserExist) {
      return res.status(409).json({ message: "کاربری با این ایمیل یا نام کاربری از قبل وجود دارد" });
    }
  }

  // بررسی مسدود نبودن ایمیل و شماره
  if (email || phone) {
    const isUserBanned = await BanUser.findOne({
      $or: [
        ...(email ? [{ email: email.trim().toLowerCase() }] : []),
        ...(phone ? [{ phone: phone.trim() }] : [])
      ]
    });
    if (isUserBanned) {
      return res.status(403).json({ message: "این ایمیل یا شماره تماس مسدود شده است" });
    }
  }

  // تولید کد ۵ رقمی تصادفی
  const code = Math.floor(10000 + Math.random() * 90000).toString();

  // حذف کدهای قبلی این ایمیل برای جلوگیری از تداخل
  await Otp.deleteMany({ email });

  // ذخیره کد در دیتابیس (با ایندکس انقضای ۲ دقیقه‌ای)
  await Otp.create({ email, code });

  // ارسال ایمیل
  await sendOtpEmail(email, code);

  return res.status(200).json({
    message: "کد تایید به ایمیل شما ارسال شد",
    expiresIn: 120,
  });
};

/**
 * تایید کد OTP و تکمیل ثبت‌نام کاربر
 */
exports.verifyOtp = async (req, res) => {
  const { code, ...userFormData } = req.body;

  if (!code) {
    return res.status(400).json({ message: "وارد کردن کد تایید الزامی است" });
  }

  // اعتبارسنجی فیلدهای فرم
  const validationResult = registerValidator(userFormData);
  if (validationResult !== true) {
    return res.status(422).json(validationResult);
  }

  const { username, name, email, password, phone } = userFormData;

  // بررسی صحت کد OTP در دیتابیس
  const otpRecord = await Otp.findOne({ email, code });

  if (!otpRecord) {
    return res.status(400).json({ message: "کد تایید وارد شده نادرست است یا منقضی شده است" });
  }

  // کد معتبر است؛ رکورد OTP را حذف می‌کنیم
  await Otp.deleteMany({ email });

  // بررسی مجدد یکتایی
  const isUserExist = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserExist) {
    return res.status(409).json({ message: "کاربری با این ایمیل یا نام کاربری از قبل وجود دارد" });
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
    expiresIn: "30d",
  });

  // ست کردن کوکی HttpOnly
  res.cookie("token", accessToken, COOKIE_OPTIONS);

  return res.status(201).json({
    user: userObject,
    message: "ثبت‌نام با موفقیت انجام شد و وارد سیستم شدید",
  });
};

/**
 * ارسال کد تایید جهت فراموشی و بازیابی رمز عبور
 */
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "لطفاً ایمیل خود را وارد کنید" });
  }

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({ message: "کاربری با این ایمیل یافت نشد" });
  }

  // تولید کد ۵ رقمی
  const code = Math.floor(10000 + Math.random() * 90000).toString();

  await Otp.deleteMany({ email });
  await Otp.create({ email, code });

  await sendOtpEmail(email, code);

  return res.status(200).json({
    message: "کد تایید بازیابی رمز عبور به ایمیل شما ارسال شد",
    expiresIn: 120,
  });
};

/**
 * تایید کد و تنظیم رمز عبور جدید
 */
exports.resetPassword = async (req, res) => {
  const { email, code, newPassword, confirmPassword } = req.body;

  if (!email || !code || !newPassword || !confirmPassword) {
    return res.status(400).json({ message: "لطفاً تمامی فیلدها را تکمیل کنید" });
  }

  if (newPassword !== confirmPassword) {
    return res.status(400).json({ message: "رمز عبور جدید با تکرار آن مطابقت ندارد" });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({ message: "رمز عبور جدید باید حداقل ۶ کاراکتر باشد" });
  }

  // بررسی کد OTP
  const otpRecord = await Otp.findOne({ email, code });

  if (!otpRecord) {
    return res.status(400).json({ message: "کد تایید وارد شده نادرست است یا منقضی شده است" });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ message: "کاربری با این مشخصات یافت نشد" });
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  user.password = hashedPassword;
  await user.save();

  // پاک کردن رکورد OTP
  await Otp.deleteMany({ email });

  return res.status(200).json({
    message: "رمز عبور شما با موفقیت تغییر یافت. اکنون می‌توانید وارد شوید",
  });
};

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
    return res.status(409).json({ message: "کاربری با این ایمیل یا نام کاربری از قبل وجود دارد" });
  }

  const isUserBanned = await BanUser.findOne({ phone });

  if (isUserBanned) {
    return res.status(409).json({ message: "این شماره تماس مسدود شده است" });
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
    expiresIn: "30d",
  });

  res.cookie("token", accessToken, COOKIE_OPTIONS);

  return res.status(201).json({
    user: userObject,
    message: "ثبت‌نام با موفقیت انجام شد و توکن در HttpOnly Cookie ذخیره شد",
  });
};

exports.login = async (req, res) => {
  const { identifier, password } = req.body;

  const user = await User.findOne({
    $or: [{ username: identifier }, { email: identifier }],
  });

  if (!user) {
    return res.status(404).json({ message: "کاربری با این ایمیل یا نام کاربری یافت نشد" });
  }

  if (user.isBanned) {
    return res.status(403).json({ message: "حساب کاربری شما توسط مدیر سایت مسدود شده است" });
  }

  const isUserBanned = await BanUser.findOne({
    $or: [
      { email: user.email.toLowerCase() },
      ...(user.phone ? [{ phone: user.phone }] : [])
    ]
  });

  if (isUserBanned) {
    return res.status(403).json({ message: "حساب کاربری شما توسط مدیر سایت مسدود شده است" });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(401).json({ message: "رمز عبور اشتباه است" });
  }

  const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });

  const userObject = user.toObject();
  delete userObject.password;

  res.cookie("token", accessToken, COOKIE_OPTIONS);

  return res.status(200).json({
    user: userObject,
    message: "ورود موفقیت‌آمیز بود و توکن در HttpOnly Cookie ذخیره شد",
  });
};

exports.logout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  return res.status(200).json({ message: "خروج با موفقیت انجام شد" });
};

exports.me = async (req, res) => {
  return res.status(200).json({ user: req.user });
};

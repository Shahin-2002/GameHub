const express = require('express');
const router = express.Router();
const controller = require('../../controllers/V1/auth');
const authMiddleware = require('../../middlewares/auth');

/**
 * @swagger
 * tags:
 *   - name: Auth
 *     description: عملیات ورود، ثبت‌نام و بازیابی رمز عبور
 */

/**
 * @swagger
 * /auth/send-otp:
 *   post:
 *     summary: ارسال کد تایید یک‌بار مصرف به ایمیل جهت ثبت‌نام
 *     tags: [Auth]
 */
router.post('/send-otp', controller.sendOtp);

/**
 * @swagger
 * /auth/verify-otp:
 *   post:
 *     summary: تایید کد OTP و ثبت‌نام کاربر
 *     tags: [Auth]
 */
router.post('/verify-otp', controller.verifyOtp);

/**
 * @swagger
 * /auth/forgot-password:
 *   post:
 *     summary: درخواست کد تایید بازیابی رمز عبور
 *     tags: [Auth]
 */
router.post('/forgot-password', controller.forgotPassword);

/**
 * @swagger
 * /auth/reset-password:
 *   post:
 *     summary: تایید کد و تعیین رمز عبور جدید
 *     tags: [Auth]
 */
router.post('/reset-password', controller.resetPassword);

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: ثبت‌نام مستقیم کاربر جدید
 *     tags: [Auth]
 */
router.post('/register', controller.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: ورود کاربر و دریافت HttpOnly Cookie
 *     tags: [Auth]
 */
router.post('/login', controller.login);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: خروج و پاک کردن کوکی
 *     tags: [Auth]
 */
router.post('/logout', controller.logout);

/**
 * @swagger
 * /auth/me:
 *   get:
 *     summary: دریافت اطلاعات خود کاربر
 *     tags: [Auth]
 */
router.get('/me', authMiddleware, controller.me);

module.exports = router;

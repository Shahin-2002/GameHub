const express = require('express');
const router = express.Router();
const controller = require('../../controllers/V1/auth');

/**
 * @swagger
 * tags:
 *   - name: Auth
 *     description: عملیات ورود و ثبت‌نام و اطلاعات کاربر
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: ثبت‌نام کاربر جدید
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string, example: "Ali" }
 *               email: { type: string, example: "ali@example.com" }
 *               password: { type: string, example: "123456" }
 *     responses:
 *       201:
 *         description: کاربر با موفقیت ثبت شد
 *       400:
 *         description: خطا در اطلاعات ورودی
 */
router.post('/register', controller.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: ورود کاربر و دریافت JWT
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email: { type: string, example: "ali@example.com" }
 *               password: { type: string, example: "123456" }
 *     responses:
 *       200:
 *         description: ورود موفق و دریافت توکن
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token: { type: string }
 *       401:
 *         description: ایمیل یا رمز عبور اشتباه
 */
router.post('/login', controller.login);

/**
 * @swagger
 * /auth/me:
 *   get:
 *     summary: دریافت اطلاعات خود کاربر (نیازمند JWT)
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: اطلاعات کاربر
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         description: نیاز به ورود
 */
router.get('/me', controller.me);

module.exports = router;

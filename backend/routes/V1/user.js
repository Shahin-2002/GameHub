const express = require('express');
const router = express.Router();

const userController = require('../../controllers/V1/user');
const authMiddleware = require('../../middlewares/auth');
const isAdminMiddleware = require('../../middlewares/isAdmin');

/**
 * @swagger
 * tags:
 *   - name: Users
 *     description: عملیات مربوط به کاربران
 */

/**
 * @swagger
 * /users/ban/{id}:
 *   post:
 *     summary: مسدود کردن کاربر (فقط ادمین)
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: شناسه کاربر برای مسدودسازی
 *         schema:
 *           type: string
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: کاربر با موفقیت مسدود شد
 *       401:
 *         description: نیاز به احراز هویت
 *       403:
 *         description: فقط ادمین‌ها می‌توانند این عملیات را انجام دهند
 */
router.route('/ban/:id').post(authMiddleware, isAdminMiddleware, userController.banUser);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: دریافت لیست تمام کاربران (فقط ادمین)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: لیست کاربران بدون پسورد
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       401:
 *         description: نیاز به احراز هویت
 *       403:
 *         description: فقط ادمین‌ها می‌توانند این عملیات را انجام دهند
 */
router.route('/').get(authMiddleware, isAdminMiddleware, userController.getAll).put(authMiddleware, userController.updateUser);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: حذف کاربر (فقط ادمین)
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: شناسه کاربر برای حذف
 *         schema:
 *           type: string
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: کاربر با موفقیت حذف شد
 *       401:
 *         description: نیاز به احراز هویت
 *       403:
 *         description: فقط ادمین‌ها می‌توانند این عملیات را انجام دهند
 */
router.route('/:id').delete(authMiddleware, isAdminMiddleware, userController.removeUser);



router.route('/dashboard').get(authMiddleware, userController.getUserDashboard);
router.route('/bookmarks/:gameId').post(authMiddleware, userController.toggleBookmark);

router.route('/role/:id').put(authMiddleware, isAdminMiddleware, userController.changeRole);
module.exports = router;

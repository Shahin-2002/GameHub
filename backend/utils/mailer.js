const nodemailer = require("nodemailer");

/**
 * ایجاد Transporter جیمیل با استفاده از تنظیمات .env
 */
const getTransporter = () => {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS ? process.env.EMAIL_PASS.replace(/\s+/g, '') : '';

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
      secure: process.env.SMTP_PORT === "465",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS.replace(/\s+/g, ''),
      },
    });
  }

  // استفاده از سرویس استاندارد Gmail SMTP
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: user,
      pass: pass,
    },
  });
};

/**
 * ارسال کد تایید OTP به ایمیل کاربر
 * @param {string} to - آدرس ایمیل کاربر
 * @param {string} code - کد ۵ رقمی
 */
exports.sendOtpEmail = async (to, code) => {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass) {
    return { success: false, reason: "NO_CREDENTIALS" };
  }

  const transporter = getTransporter();

  const htmlContent = `
    <div dir="rtl" style="font-family: Tahoma, Arial, sans-serif; background-color: #0b0f17; color: #ffffff; padding: 40px 20px; border-radius: 16px; max-width: 500px; margin: 0 auto; border: 1px solid rgba(74, 222, 128, 0.2); box-shadow: 0 0 40px rgba(74, 222, 128, 0.1);">
      <div style="text-align: center; margin-bottom: 24px;">
        <h1 style="color: #4ade80; font-size: 28px; margin: 0; font-weight: 900; letter-spacing: 1px;">🎮 گیم‌هاب</h1>
        <p style="color: #9ca3af; font-size: 14px; margin-top: 6px;">بزرگ‌ترین پلتفرم گیمرهای ایرانی</p>
      </div>

      <div style="background: rgba(17, 24, 39, 0.8); border: 1px solid rgba(74, 222, 128, 0.15); border-radius: 12px; padding: 24px; text-align: center; margin-bottom: 20px;">
        <p style="font-size: 15px; color: #e5e7eb; margin: 0 0 16px 0;">کد تایید یک‌بار مصرف شما جهت ثبت‌نام در گیم‌هاب:</p>
        <div style="display: inline-block; background: #052e16; border: 2px dashed #4ade80; color: #4ade80; font-size: 32px; font-weight: bold; letter-spacing: 8px; padding: 12px 28px; border-radius: 10px; margin: 10px 0;">
          ${code}
        </div>
        <p style="font-size: 12px; color: #ef4444; margin-top: 16px;">⏱ این کد به مدت <b>۲ دقیقه</b> معتبر است.</p>
      </div>

      <p style="font-size: 12px; color: #6b7280; text-align: center; margin: 0;">اگر شما این درخواست را نداده‌اید، این ایمیل را نادیده بگیرید.</p>
    </div>
  `;

  try {
    const info = await transporter.sendMail({
      from: `"گیم‌هاب" <${user}>`,
      to,
      subject: `کد تایید ثبت‌نام در گیم‌هاب: ${code}`,
      html: htmlContent,
    });
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("❌ [خطای ارسال ایمیل]:", error.message);
    return { success: false, error: error.message };
  }
};

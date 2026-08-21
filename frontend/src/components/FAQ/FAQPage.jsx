'use client';

import { useState } from 'react';
import './FAQPage.css';
import { HelpCircle, Plus, Minus, Gamepad2 } from 'lucide-react';
import Link from 'next/link';

export default function FAQPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      question: 'چطور می‌تونم در گیم‌هاب ثبت‌نام کنم؟',
      answer:
        'برای ثبت‌نام، روی دکمه "ثبت‌نام" در بالای صفحه کلیک کنید. اطلاعات خودتون (نام، نام کاربری، ایمیل، شماره تماس و رمز عبور) رو وارد کنید. بعد از زدن دکمه دریافت کد، یک کد تایید ۵ رقمی به ایمیلتون ارسال میشه که با وارد کردن اون در عرض چند ثانیه حسابتون فعال و وارد سایت میشید!',
    },
    {
      question: 'اگر رمز عبورم رو فراموش کردم، چیکار کنم؟',
      answer:
        'خیلی راحت! در صفحه ورود روی گزینه "فراموشی رمز عبور" بزنید و ایمیل حسابتون رو وارد کنید. یک کد تایید ۵ رقمی به ایمیلتون ارسال میشه که با وارد کردن اون می‌تونید سریعاً رمز عبور جدیدتون رو ثبت کنید.',
    },
    {
      question: 'کد تایید ایمیل (OTP) چقدر اعتبار داره؟',
      answer:
        'کدهای تایید ارسالی برای ثبت‌نام و بازیابی رمز عبور به مدت ۲ دقیقه معتبر هستند. اگر در این مدت کد رو وارد نکنید، می‌تونید بعد از پایان تایمر روی دکمه "ارسال مجدد کد تایید" کلیک کنید.',
    },
    {
      question: 'آیا امنیت حساب و اطلاعات من در گیم‌هاب تضمین شده است؟',
      answer:
        'بله، ۱۰۰٪! ما از نشست‌های امن مبتنی بر HttpOnly Cookie و توکن‌های استاندارد JWT استفاده می‌کنیم؛ همچنین رمزهای عبور با الگوریتم قدرتمند bcrypt هش شده و اطلاعات شخصی و شماره تماس شما به صورت کاملاً ایمن نگهداری می‌شوند.',
    },
    {
      question: 'چطور می‌تونم برای بازی‌ها نظر یا امتیاز ثبت کنم؟',
      answer:
        'کافیه وارد حساب کاربری خودتون بشید، وارد صفحه بازی مورد نظرتون بشید و در بخش نظرات، امتیاز و نقد و تجربه‌تون رو به اشتراک بذارید تا بقیه گیمرها هم ازش استفاده کنن.',
    },
    {
      question: 'چطور به پنل کاربری دسترسی داشته باشم؟',
      answer:
        'کافیه وارد حسابتون بشید و روی نام خودتون در نوبار بالای صفحه کلیک کنید؛ سپس گزینه "پنل کاربری من" رو انتخاب کنید تا به بخش مدیریت حساب و فعالیت‌هاتون دسترسی داشته باشید.',
    },
    {
      question: 'چرا بعضی از بازی‌ها هنوز در سایت قرار نگرفتن؟',
      answer:
        'تیم ما به صورت روزانه بازی‌های جدید، کرک‌شده و مقالات جذاب رو اضافه می‌کنه. اگر بازی خاصی مد نظرتونه، می‌تونید از بخش پشتیبانی یا تماس با ما بهمون پیشنهاد بدید تا در سریع‌ترین زمان ممکن اضافه‌ش کنیم.',
    },
    {
      question: 'اطلاعات و سیستم مورد نیاز بازی‌ها چطور جمع‌آوری میشه؟',
      answer:
        'اطلاعات و سیستم‌های حداقل و پیشنهادی بازی‌ها از مراجع رسمی توسعه‌دهندگان، ناشران و پایگاه‌های داده معتبر بین‌المللی با دقت بالا جمع‌آوری و بومی‌سازی میشن.',
    },
  ];

  return (
    <div className="min-h-screen bg-transparent text-slate-100 relative" dir="rtl">
      {/* دکوراسیون پس‌زمینه نئونی */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-cyber-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-green-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 left-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        {/* هدر */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="flex items-center justify-center gap-2 mb-6">
            <HelpCircle className="w-8 h-8 text-green-400" />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 bg-gradient-to-l from-white via-green-100 to-white bg-clip-text text-transparent">
            سوالات متداول
          </h1>
          <p className="text-gray-400 text-lg sm:text-xl max-w-3xl mx-auto">
            پاسخ سریع به متداول‌ترین سوالات و راهنمای بخش‌های مختلف گیم‌هاب
          </p>
        </div>

        {/* لیست سوالات */}
        <div className="flex flex-col gap-3.5 sm:gap-4 mb-16">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;

            return (
              <div
                key={index}
                className={`bg-gray-900/40 backdrop-blur-sm border rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-green-500/40 shadow-[0_0_25px_rgba(74,222,128,0.1)]'
                    : 'border-gray-800/80 hover:border-gray-700'
                }`}
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="flex items-center justify-between w-full p-4 sm:p-5 text-right cursor-pointer"
                >
                  <h3
                    className={`text-base sm:text-lg font-bold flex-1 transition-colors ${
                      isOpen ? 'text-green-400' : 'text-white'
                    }`}
                  >
                    {faq.question}
                  </h3>
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center mr-3 transition-all ${
                      isOpen
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5">
                    <div className="bg-gray-950/60 rounded-xl p-4 sm:p-5 border border-gray-800/60">
                      <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* بخش تماس و پشتیبانی */}
        <div className="bg-gradient-to-r from-green-500/10 via-emerald-500/10 to-green-500/10 backdrop-blur-sm border border-green-500/30 rounded-3xl p-8 sm:p-12 text-center">
          <div className="max-w-2xl mx-auto">
            <Gamepad2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">
              پاسخ سوالت رو پیدا نکردی؟
            </h3>
            <p className="text-gray-400 text-sm sm:text-base mb-6">
              تیم پشتیبانی گیم‌هاب همیشه آماده پاسخگویی و راهنمایی شماست!
            </p>
            <Link
              href="/support"
              className="inline-block bg-gradient-to-r from-green-500 to-emerald-500 text-black px-8 py-3.5 rounded-xl font-black hover:from-green-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_0_30px_rgba(74,222,128,0.3)] hover:scale-105"
            >
              تماس با پشتیبانی
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

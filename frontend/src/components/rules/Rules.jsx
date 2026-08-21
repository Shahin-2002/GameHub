'use client';

import { Shield, Scale, Users, MessageSquare, Lock, AlertTriangle, Eye, Sparkles, Gamepad2, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export default function TermsPage() {
  const sections = [
    {
      icon: Gamepad2,
      title: 'خوش اومدی گیمر!',
      content: 'قبل از اینکه در دنیای گیم‌هاب غرق بشی، بهتره با قوانین جمع دوستانه‌مون آشنا بشی! اینجا جامعه‌ای از گیمرهاست و همه بر پایه احترام متقابل فعالیت می‌کنیم. با ثبت‌نام یا استفاده از امکانات سایت، این قوانین ساده و شفاف رو می‌پذیرید تا در کنار هم بهترین فضا رو تجربه کنیم.'
    },
    {
      icon: Users,
      title: 'حساب کاربری و امنیت',
      content: 'اطلاعات حساب کاربریت رو مثل لوت‌های افسانه‌ای (Legendary) محافظت کن! سیستم ما با تایید ایمیل (OTP) و نشست‌های امن محافظت میشه. مسئولیت تمام فعالیت‌هایی که با حساب شما انجام میشه به عهده خودتونه؛ پس در حفظ رمز عبور خود کوشا باش و در صورت مشاهده هرگونه مورد مشکوک سریعاً به پشتیبانی اطلاع بده.'
    },
    {
      icon: MessageSquare,
      title: 'نقدها، نظرات و درخواست‌ها',
      content: 'اینجا جاییه که می‌تونی نقد بنویسی، به بازی‌ها امتیاز بدی و بازی‌های دلخواهت رو برای بررسی پیشنهاد کنی. نقد منفی و بیان نقاط ضعف کاملاً آزاده، اما حفظ احترام جامعه خط قرمز ماست. هرگونه توهین، الفاظ نامناسب، اسپم یا تبلیغات غیرمرتبط منجر به مسدودسازی حساب خواهد شد.'
    },
    {
      icon: Shield,
      title: 'مالکیت محتوا و حقوق نشر',
      content: 'بررسی‌های تخصصی، مقالات، بنچمارک‌ها و طراحی‌های منتشرشده در گیم‌هاب حاصل تلاش تیم تحریریه است. استفاده از این محتوا تنها با ذکر منبع و قرار دادن لینک مستقیم به گیم‌هاب مجاز است. بیایید فرهنگ کپی‌رایت و احترام به زحمات تولیدکنندگان محتوا رو باهم رعایت کنیم.'
    },
    {
      icon: Lock,
      title: 'حریم خصوصی و اطلاعات کاربران',
      content: 'اطلاعات هویتی، ایمیل و شماره تماس شما نزد گیم‌هاب در نهایت امنیت و به صورت رمزنگاری‌شده نگهداری میشه و تحت هیچ شرایطی به اشتراک گذاشته یا فروخته نخواهد شد. ما برای حفظ حریم خصوصی شما ارزش بسیار بالایی قائلیم.'
    },
    {
      icon: AlertTriangle,
      title: 'خط قرمزها و سوءاستفاده',
      content: 'استفاده از بات‌ها، اسکریپت‌های مخرب، ایجاد حساب‌های غیرواقعی متعدد یا تلاش برای اخلال در عملکرد سرورها ممنوع است. جامعه گیم‌هاب فضایی امن و منصفانه برای همه است و نقض این موارد موجب محدودیت دائمی دسترسی خواهد شد.'
    },
    {
      icon: Eye,
      title: 'دقت اطلاعات و وضعیت بازی‌ها',
      content: 'تیم ما همواره می‌کوشد دقیق‌ترین و جدیدترین سیستم‌های مورد نیاز، تاریخ‌های عرضه و وضعیت کرک بازی‌ها را ارائه دهد؛ با این وجود، به دلیل آپدیت‌های پیاپی بازی‌ها و تغییرات سازندگان، اطلاعات جنبه راهنما داشته و ممکن است نیاز به به‌روزرسانی لحظه‌ای داشته باشد.'
    },
    {
      icon: Sparkles,
      title: 'به‌روزرسانی قوانین',
      content: 'درست مثل بازی‌های آنلاین که با پچ‌ها و آپدیت‌ها کامل‌تر میشن، ممکن است قوانین گیم‌هاب نیز در طول زمان با افزودن ویژگی‌های جدید بهبود یابد. ادامه استفاده شما از پلتفرم به معنی پذیرش آخرین نسخه قوانین خواهد بود.'
    }
  ];

  return (
    <div className="min-h-screen bg-transparent text-slate-100 px-4 sm:px-6 lg:px-8 relative" dir="rtl">
      {/* دکوراسیون پس‌زمینه نئونی */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-cyber-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70"></div>
        <div className="absolute top-20 right-4 sm:right-20 w-72 sm:w-96 h-72 sm:h-96 bg-green-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-4 sm:left-20 w-64 sm:w-80 h-64 sm:h-80 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto pt-28 pb-16">
        {/* هدر */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="flex items-center justify-center gap-2 mb-4 sm:mb-6">
            <Scale className="w-8 h-8 text-green-400" />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-4 sm:mb-6 bg-gradient-to-l from-white via-green-100 to-white bg-clip-text text-transparent leading-tight">
            قوانین و مقررات گیم‌هاب
          </h1>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            مرام‌نامه و اصول حضور در پلتفرم گیم‌هاب برای ایجاد جامعه‌ای پویا، امن و محترمانه
          </p>
          <div className="mt-4 sm:mt-6 text-sm text-gray-500 flex items-center justify-center gap-1.5">
            <HeartHandshake className="w-4 h-4 text-green-400" />
            <span>آخرین بازبینی و به‌روزرسانی: <strong className="text-green-400 font-bold">۱۴۰۳</strong></span>
          </div>
        </div>

        {/* محتوای اصلی بخش‌ها */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div
                key={index}
                className="group bg-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 sm:p-8 hover:border-green-500/30 hover:bg-gray-900/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
                  <div className="bg-green-500/10 p-3 sm:p-4 rounded-xl border border-green-500/20 flex-shrink-0 group-hover:bg-green-500/15 transition-colors w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-green-400" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl sm:text-2xl font-black text-white mb-2 sm:mb-3 group-hover:text-green-400 transition-colors">
                      {section.title}
                    </h2>
                    <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                      {section.content}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* بخش ارتباط با پشتیبانی */}
        <div className="mt-12 sm:mt-16 bg-gradient-to-r from-green-500/10 via-gray-900/50 to-emerald-500/10 backdrop-blur-sm border border-green-500/30 rounded-3xl p-6 sm:p-10 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-3 sm:mb-4">سوالی درباره قوانین داری؟</h3>
            <p className="text-gray-400 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
              اگر در خصوص هر یک از بندهای مرام‌نامه یا استفاده از خدمات ابهامی داری، تیم پشتیبانی ما همیشه پاسخگوی شماست.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/support"
                className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-emerald-500 text-black px-8 py-3.5 rounded-xl font-black hover:from-green-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_0_20px_rgba(74,222,128,0.3)] hover:scale-105 text-center"
              >
                تماس با پشتیبانی
              </Link>
              <Link
                href="/faq"
                className="w-full sm:w-auto bg-gray-800/60 border border-gray-700 text-white px-8 py-3.5 rounded-xl font-bold hover:border-green-500/50 hover:bg-gray-800 transition-all duration-300 text-center"
              >
                سوالات متداول
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

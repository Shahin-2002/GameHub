'use client';

import Link from 'next/link';
import {
  Shield,
  Lock,
  Eye,
  Database,
  UserCheck,
  Bell,
  Trash2,
  FileText,
  Cookie,
  KeyRound,
  Sparkles,
} from 'lucide-react';

export default function PrivacyPage() {
  const sections = [
    {
      icon: Database,
      title: 'چه اطلاعاتی را دریافت می‌کنیم؟',
      content:
        'برای ساخت حساب در گیم‌هاب و استفاده از قابلیت‌های تعاملی، تنها اطلاعات پایه و ضروری را دریافت می‌کنیم: نام، نام کاربری، ایمیل معتبر (جهت ارسال کد تایید OTP و بازیابی رمز عبور) و شماره موبایل. همچنین کلمات عبور پیش از ذخیره‌سازی، توسط الگوریتم‌های پیشرفته غیرقابل بازگشت هش (Hash) می‌شوند.',
    },
    {
      icon: Eye,
      title: 'اطلاعات چگونه استفاده می‌شوند؟',
      content:
        'اطلاعات شما صرفاً برای ارائه تجربه‌ای شخصی‌سازی‌شده، ذخیره دیدگاه‌ها و امتیازات شما به بازی‌ها، ثبت درخواست‌های بازی جدید و حفظ امنیت حساب کاربری استفاده می‌شود. ما تحت هیچ شرایطی اطلاعات کاربران را در اختیار شرکت‌های تبلیغاتی یا اشخاص ثالث قرار نمی‌دهیم.',
    },
    {
      icon: Cookie,
      title: 'کوکی‌ها و حفظ نشست کاربری',
      content:
        'گیم‌هاب از کوکی‌های امن و رمزنگاری‌شده فقط برای حفظ وضعیت ورود (لاگین ماندن شما در سایت) استفاده می‌کند تا نیازی به ورود مکرر نداشته باشید. این کوکی‌ها حاوی اطلاعات حساس مانند رمز عبور شما نیستند و در هر زمان با خروج از حساب پاک می‌شوند.',
    },
    {
      icon: KeyRound,
      title: 'امنیت و حفاظت از داده‌ها',
      content:
        'تمامی ارتباطات میان مرورگر شما و سرورهای گیم‌هاب از طریق پروتکل امن SSL رمزنگاری می‌شود. همچنین کد‌های تایید ایمیلی دارای انقضای کوتاه‌مدت (۲ دقیقه) هستند تا از هرگونه سوءاستفاده احتمالی جلوگیری شود.',
    },
    {
      icon: UserCheck,
      title: 'کنترل و دسترسی به اطلاعات شخصی',
      content:
        'شما در هر زمان می‌توانید از طریق پنل کاربری اختصاصی خود، اطلاعات حساب، نام نمایشی و کلمه عبور را ویرایش کنید یا لیست دیدگاه‌ها و فعالیت‌های ثبت‌شده خود را مشاهده و مدیریت نمایید.',
    },
    {
      icon: Bell,
      title: 'اطلاع‌رسانی‌ها و پیام‌ها',
      content:
        'ایمیل‌های ارسالی از گیم‌هاب فقط شامل کدهای تایید ورود، بازیابی رمز عبور یا اطلاعیه‌های ضروری مربوط به حساب کاربری شماست. ما هرگز ایمیل‌های اسپم و تبلیغاتی آزاردهنده برای شما ارسال نخواهیم کرد.',
    },
    {
      icon: Trash2,
      title: 'حذف یا غیرفعال‌سازی حساب',
      content:
        'چنانچه تمایل به حذف حساب کاربری خود داشته باشید، می‌توانید از طریق بخش پشتیبانی یا تنظیمات حساب درخواست خود را ثبت کنید تا اطلاعات کاربری شما به صورت دائمی از پایگاه داده حذف گردد.',
    },
    {
      icon: FileText,
      title: 'به‌روزرسانی سیاست حریم خصوصی',
      content:
        'در صورت اعمال هرگونه تغییر ساختاری در نحوه ارائه خدمات یا ارتقای استانداردهای امنیتی، این صفحه به‌روزرسانی شده و تاریخ آخرین نسخه در بالای صفحه درج خواهد شد.',
    },
  ];

  return (
    <div className="min-h-screen bg-transparent text-slate-100 px-4 sm:px-6 lg:px-8 selection:bg-green-500 selection:text-black relative" dir="rtl">
      {/* دکوراسیون پس‌زمینه نئونی */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-cyber-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70"></div>
        <div className="absolute top-20 right-4 sm:right-20 w-72 sm:w-96 h-72 sm:h-96 bg-green-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 left-4 sm:left-20 w-64 sm:w-80 h-64 sm:h-80 bg-blue-600/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto pt-28 pb-16">
        {/* هدر */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-black mb-4 shadow-[0_0_15px_rgba(74,222,128,0.2)]">
            <Lock className="w-4 h-4" />
            <span>امنیت و شفافیت در گیم‌هاب</span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-4 sm:mb-6 bg-gradient-to-l from-white via-green-100 to-white bg-clip-text text-transparent">
            حریم خصوصی کاربران
          </h1>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            ما متعهد به حفظ بالاترین سطح امنیت و احترام به داده‌های شخصی تک‌تک اعضای جامعه گیم‌هاب هستیم.
          </p>
          <div className="mt-4 sm:mt-6 text-xs text-gray-500 font-mono">
            آخرین بازبینی و به‌روزرسانی:{' '}
            <span className="text-green-400 font-bold">۲۰۲۶</span>
          </div>
        </div>

        {/* باکس هایلایت تعهد امنیت */}
        <div className="mb-12 bg-gradient-to-r from-green-500/10 via-gray-900/60 to-emerald-500/10 border border-green-500/30 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-[0_0_40px_rgba(74,222,128,0.1)]">
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
            <div className="bg-green-500/20 p-3 sm:p-4 rounded-2xl border border-green-500/30 shrink-0 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.2)]">
              <Shield className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <h3 className="text-white font-black text-lg sm:text-2xl mb-2">
                تعهد ما به امنیت اطلاعات گیمرها
              </h3>
              <p className="text-gray-300 leading-relaxed text-xs sm:text-sm">
                در گیم‌هاب، اصل بنیادین ما شفافیت کامل و عدم جمع‌آوری داده‌های غیرضروری است. ما از فناوری‌های استاندارد رمزنگاری برای مراقبت از نشست‌ها و کلمات عبور استفاده می‌کنیم تا شما با خیالی آسوده روی لذت بردن از بازی‌ها و اشتراک نظرات با سایر گیمرها تمرکز کنید.
              </p>
            </div>
          </div>
        </div>

        {/* کارت‌های سیاست حریم خصوصی */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div
                key={index}
                className="group bg-gray-900/30 backdrop-blur-sm border border-gray-800 hover:border-green-500/40 rounded-3xl p-6 sm:p-7 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(74,222,128,0.1)] flex flex-col"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-green-500/10 p-3 rounded-2xl border border-green-500/20 shrink-0 group-hover:bg-green-500/20 transition-colors w-12 h-12 flex items-center justify-center text-green-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-base sm:text-lg font-black text-white mb-2 group-hover:text-green-400 transition-colors">
                      {section.title}
                    </h2>
                    <p className="text-gray-400 leading-relaxed text-xs sm:text-sm">
                      {section.content}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* بخش پایینی تماس و قوانین */}
        <div className="mt-12 sm:mt-16 bg-gray-900/40 backdrop-blur-md border border-gray-800 rounded-3xl p-6 sm:p-10 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
              سوالی درباره حفظ حریم خصوصی دارید؟
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm mb-6 sm:mb-8 leading-relaxed">
              اگر ابهام یا سوالی درباره نحوه نگهداری اطلاعات حساب خود دارید، با کمال میل پاسخگوی شما هستیم.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/aboutus"
                className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-emerald-500 text-black px-6 sm:px-8 py-3 rounded-xl font-black hover:from-green-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_0_20px_rgba(74,222,128,0.3)] text-xs sm:text-sm text-center"
              >
                درباره ما و تیم گیم‌هاب
              </Link>
              <Link
                href="/rules"
                className="w-full sm:w-auto bg-gray-800/80 border border-gray-700 text-white px-6 sm:px-8 py-3 rounded-xl font-bold hover:border-green-500/50 hover:bg-gray-800 transition-all text-xs sm:text-sm text-center"
              >
                مطالعه قوانین و مقررات
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

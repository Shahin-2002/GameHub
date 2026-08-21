'use client';

import Link from 'next/link';
import {
  Gamepad2,
  Send,
  Mail,
  ShieldCheck,
  Award,
  Users2,
  Headphones,
  Heart,
  MessageCircle,
  Share2,
  Globe,
  Tv,
} from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    about: [
      { name: 'درباره ما', href: '/aboutus' },
      { name: 'قوانین و مقررات', href: '/rules' },
      { name: 'حریم خصوصی', href: '/privacy' },
      { name: 'پشتیبانی', href: '/support' },
    ],
    games: [
      { name: 'همه بازی‌ها', href: '/games' },
      { name: 'جدیدترین بازی‌ها', href: '/games' },
      { name: 'برترین امتیازها', href: '/games' },
      { name: 'بازی‌های کرک شده', href: '/cracked-games' },
    ],
    content: [
      { name: 'داستان و تحلیل بازی‌ها', href: '/articles' },
      { name: 'روایت و لور (Lore) کامل', href: '/articles' },
      { name: 'معرفی و نقد تخصصی', href: '/games' },
      { name: 'نقد و دیدگاه کاربران', href: '/games' },
    ],
    support: [
      { name: 'سوالات متداول (FAQ)', href: '/faq' },
      { name: 'ارسال پیام پشتیبانی', href: '/support' },
      { name: 'ثبت‌نام در سایت', href: '/register' },
      { name: 'ورود به حساب', href: '/login' },
    ],
  };

  const features = [
    {
      icon: Award,
      title: 'نقد و بررسی تخصصی',
      desc: 'بررسی دقیق و امتیازدهی بی‌طرفانه بازی‌ها',
    },
    {
      icon: Users2,
      title: 'جامعه گیمرهای فعال',
      desc: 'اشتراک‌گذاری نظرات و تجربه هزاران گیمر',
    },
    {
      icon: ShieldCheck,
      title: 'دیتابیس جامع و معتبر',
      desc: 'اطلاعات کامل و بروز عناوین روز دنیا',
    },
    {
      icon: Headphones,
      title: 'پشتیبانی و همراهی',
      desc: 'پاسخگویی سریع به سوالات و بازخوردها',
    },
  ];

  return (
    <footer
      className="relative bg-slate-950/90 text-white border-t border-slate-800/80 selection:bg-green-500 selection:text-black overflow-hidden backdrop-blur-xl"
      dir="rtl"
    >
      {/* دکوراسیون پس‌زمینه نئونی */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* بخش ویژگی‌های کلیدی بالای فوتر */}
      <div className="relative z-10 border-b border-slate-800/80 bg-slate-900/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-900/30 border border-gray-800/60 hover:border-green-500/30 transition-all duration-300"
                >
                  <div className="p-2.5 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white mb-0.5">{feat.title}</h4>
                    <p className="text-[11px] sm:text-xs text-gray-400 leading-relaxed hidden sm:block">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        {/* بخش اصلی فوتر */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-10">
          {/* لوگو و توضیحات و خبرنامه */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-flex items-center gap-3 mb-4 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-green-400/30 blur-xl rounded-full animate-pulse"></div>
                  <Gamepad2 className="w-10 h-10 text-green-400 relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                </div>
                <div>
                  <span className="text-2xl font-black text-white block leading-none">
                    گیم‌هاب
                  </span>
                  <span className="text-[10px] text-green-400 font-semibold tracking-widest">
                    GAME HUB
                  </span>
                </div>
              </Link>

              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                مرجع تخصصی نقد و بررسی بازی‌های ویدیویی، اشتراک‌گذاری تجربیات گیمرها، و آخرین رویدادهای صنعت بازی در ایران.
              </p>
            </div>

            {/* خبرنامه ایمیلی */}
            <div className="bg-gray-900/40 p-4 rounded-2xl border border-gray-800">
              <div className="flex items-center gap-2 mb-2.5 text-xs font-bold text-gray-300">
                <Mail className="w-4 h-4 text-green-400" />
                <span>عضویت در خبرنامه هفتگی گیم‌هاب</span>
              </div>
              <div className="relative flex items-center">
                <input
                  type="email"
                  placeholder="ایمیل خود را وارد کنید..."
                  className="w-full bg-gray-950/80 text-white px-3.5 py-2.5 pl-12 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-1 focus:ring-green-500/20 placeholder-gray-500 text-xs transition-all"
                />
                <button
                  type="button"
                  className="absolute left-1.5 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-black p-2 rounded-lg transition-all duration-200 shadow-[0_0_15px_rgba(74,222,128,0.3)] cursor-pointer"
                  aria-label="ارسال ایمیل"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* شبکه‌های اجتماعی */}
            <div className="mt-5">
              <span className="text-xs text-gray-400 font-medium block mb-2.5">شبکه‌های اجتماعی ما:</span>
              <div className="flex items-center gap-2">
                <a
                  href="#"
                  className="w-9 h-9 flex items-center justify-center bg-gray-900 border border-gray-800 hover:border-green-500/40 hover:bg-green-500/10 rounded-xl text-gray-400 hover:text-green-400 transition-all duration-200"
                  aria-label="Discord"
                  title="دیسکورد"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 flex items-center justify-center bg-gray-900 border border-gray-800 hover:border-green-500/40 hover:bg-green-500/10 rounded-xl text-gray-400 hover:text-green-400 transition-all duration-200"
                  aria-label="Media"
                  title="ویدیوها"
                >
                  <Tv className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 flex items-center justify-center bg-gray-900 border border-gray-800 hover:border-green-500/40 hover:bg-green-500/10 rounded-xl text-gray-400 hover:text-green-400 transition-all duration-200"
                  aria-label="Community"
                  title="جامعه گیمرها"
                >
                  <Share2 className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 flex items-center justify-center bg-gray-900 border border-gray-800 hover:border-green-500/40 hover:bg-green-500/10 rounded-xl text-gray-400 hover:text-green-400 transition-all duration-200"
                  aria-label="Website"
                  title="وب‌سایت"
                >
                  <Globe className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* ستون‌های دسته‌بندی لینک‌ها (در موبایل ۲ ستونه چیده می‌شود تا فضا پر و مرتب باشد) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
            {/* ستون درباره ما */}
            <div>
              <h3 className="text-white font-black text-sm mb-4 relative inline-block">
                گیم‌هاب
                <div className="absolute -bottom-1 right-0 w-8 h-0.5 bg-green-400"></div>
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.about.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-green-400 transition-colors text-xs sm:text-sm flex items-center gap-1.5 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-700 group-hover:bg-green-400 transition-colors"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ستون بازی‌ها */}
            <div>
              <h3 className="text-white font-black text-sm mb-4 relative inline-block">
                بازی‌ها
                <div className="absolute -bottom-1 right-0 w-8 h-0.5 bg-green-400"></div>
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.games.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-green-400 transition-colors text-xs sm:text-sm flex items-center gap-1.5 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-700 group-hover:bg-green-400 transition-colors"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ستون محتوا */}
            <div>
              <h3 className="text-white font-black text-sm mb-4 relative inline-block">
                محتوا و نقد
                <div className="absolute -bottom-1 right-0 w-8 h-0.5 bg-green-400"></div>
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.content.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-green-400 transition-colors text-xs sm:text-sm flex items-center gap-1.5 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-700 group-hover:bg-green-400 transition-colors"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ستون پشتیبانی */}
            <div>
              <h3 className="text-white font-black text-sm mb-4 relative inline-block">
                راهنما و حساب
                <div className="absolute -bottom-1 right-0 w-8 h-0.5 bg-green-400"></div>
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.support.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-green-400 transition-colors text-xs sm:text-sm flex items-center gap-1.5 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-700 group-hover:bg-green-400 transition-colors"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* خط جداکننده */}
        <div className="h-px bg-gradient-to-l from-transparent via-gray-800 to-transparent mb-6"></div>

        {/* بخش زیرین کپی‌رایت و امضا */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 text-center sm:text-right">
          <div>
            © {new Date().getFullYear()} گیم‌هاب (GameHub). تمامی حقوق مادی و معنوی محفوظ است.
          </div>

          <div className="flex items-center gap-1.5">
            <span>طراحی شده با</span>
            <Heart className="w-3.5 h-3.5 text-green-400 fill-green-400" />
            <span>برای گیمرهای فارسی‌زبان</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

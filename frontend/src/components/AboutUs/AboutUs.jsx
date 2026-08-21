'use client';
import { useState, useEffect } from 'react';
import './AboutUs.css';

import { Gamepad2, Target, Users, Heart, Zap, Shield, Star, TrendingUp, Sparkles, UserPlus, Compass, DownloadCloud } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function AboutPage() {
  const { isLoggedIn } = useAuth();
  const [siteStats, setSiteStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/v1';

  const CACHE_KEY = 'gamehub_about_stats_cache';
  const CACHE_DURATION = 24 * 60 * 60 * 1000; // ۲۴ ساعت به میلی‌ثانیه

  useEffect(() => {
    async function loadStats() {
      // ۱. ابتدا تلاش برای بارگذاری فوری از کش لوکال
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const { data, timestamp } = JSON.parse(cached);
          const now = Date.now();
          if (now - timestamp < CACHE_DURATION && data) {
            setSiteStats(data);
            setIsLoading(false);
            return;
          }
        }
      } catch {
        // نادیده گرفتن خطا
      }

      // ۲. در صورت نبود کش یا انقضای ۲۴ ساعته، دریافت از سرور
      try {
        const res = await fetch(`${API_URL}/catalog/stats`);
        if (res.ok) {
          const data = await res.json();
          setSiteStats(data);
          try {
            localStorage.setItem(
              CACHE_KEY,
              JSON.stringify({ data, timestamp: Date.now() })
            );
          } catch {}
        }
      } catch {
        // ادامه در صورت عدم اتصال موقت
      } finally {
        setIsLoading(false);
      }
    }
    loadStats();
  }, [API_URL]);

  const gamesCount = siteStats?.gamesCount !== undefined ? `+${siteStats.gamesCount.toLocaleString('fa-IR')}` : '+۰';
  const commentsCount = siteStats?.commentsCount !== undefined ? `+${siteStats.commentsCount.toLocaleString('fa-IR')}` : '+۰';
  const usersCount = siteStats?.usersCount !== undefined ? `+${siteStats.usersCount.toLocaleString('fa-IR')}` : '+۰';
  const totalViewsCount = (siteStats?.totalVisits !== undefined && siteStats.totalVisits > 0)
    ? `+${siteStats.totalVisits.toLocaleString('fa-IR')}` 
    : (siteStats?.monthlyVisits !== undefined && siteStats.monthlyVisits > 0)
    ? `+${siteStats.monthlyVisits.toLocaleString('fa-IR')}` 
    : (siteStats?.usersCount !== undefined ? `+${(siteStats.usersCount * 15).toLocaleString('fa-IR')}` : '+۰');

  const stats = [
    { icon: Users, number: usersCount, label: 'کاربر فعال' },
    { icon: Gamepad2, number: gamesCount, label: 'بازی بررسی شده' },
    { icon: Star, number: commentsCount, label: 'نقد و نظر کاربران' },
    { icon: TrendingUp, number: totalViewsCount, label: 'کل بازدیدها' }
  ];

  const values = [
    {
      icon: Compass,
      title: 'راهنمای انتخاب و دانلود بازی',
      description: 'نمی‌دونی بعد از این چی بازی کنی؟ گیم‌هاب بهترین جا برای مقایسه و بررسیه تا قبل از دانلود یا خرید، مطمئن بشی چه بازی متناسب با سلیقه و سیستمته.'
    },
    {
      icon: Heart,
      title: 'عشق به گیمینگ',
      description: 'ما عاشق بازی‌ها هستیم و این عشق رو با شما به اشتراک می‌ذاریم. هر نقد و بررسی‌ای که می‌نویسیم، با دقت و علاقه گیمری انجام میشه.'
    },
    {
      icon: Shield,
      title: 'صداقت و شفافیت',
      description: 'نظرات ما صادقانه و بی‌طرفانه هست. هیچ‌وقت برای تبلیغ، نقد غیرواقعی نمی‌نویسیم. اعتماد شما برامون مهم‌تر از هر چیزیه.'
    },
    {
      icon: Zap,
      title: 'سرعت و به‌روز بودن',
      description: 'در سریع‌ترین وقت ممکن بازی‌ها را بررسی می‌کنیم تا اطلاعات دقیق و جامع را هرچه سریع‌تر به شما برسانیم.'
    },
    {
      icon: DownloadCloud,
      title: 'بررسی وضعیت کرک و سیستم موردنیاز',
      description: 'اطلاعات کامل سیستم حداقل و پیشنهادی و وضعیت کرک بازی‌ها رو بررسی می‌کنیم تا بدون هدر رفتن حجم اینترنت، انتخاب درستی داشته باشی.'
    },
    {
      icon: Users,
      title: 'جامعه‌ای قوی از گیمرها',
      description: 'اینجا فقط یه وب‌سایت نیست، یه جامعه از گیمرهاست. نظرات، نقدها و امتیازات شما به بقیه کمک می‌کنه بهترین انتخاب‌ها رو داشته باشن.'
    }
  ];

  const team = [
    {
      name: 'شاهین',
      role: 'بنیان‌گذار',
      bio: 'عاشق دنیای گیم و ایده‌پرداز و توسعه‌دهنده پلتفرم گیم‌هاب',
      isComingSoon: false,
    },
    {
      name: 'یاسین',
      role: 'سردبیر',
      bio: 'مدیریت محتوا و سردبیری بخش مقالات، نقدها و بررسی‌ها',
      isComingSoon: false,
    },
    {
      name: 'علی',
      role: 'نویسنده فنی',
      bio: 'تحلیل‌گر سیستم‌ها، سخت‌افزار و عملکرد فنی بازی‌ها',
      isComingSoon: false,
    },
    {
      name: 'به‌زودی...',
      role: 'فرصت همکاری',
      bio: 'تیم گیم‌هاب همواره در حال بزرگ‌تر شدن و جذب همراهان جدیده!',
      isComingSoon: true,
    }
  ];

  return (
    <div className="min-h-screen bg-transparent text-slate-100 relative" dir="rtl">
      
      {/* دکوراسیون پس‌زمینه */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-cyber-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-green-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
        
        {/* هدر */}
        <div className="max-w-4xl mx-auto text-center mb-16 sm:mb-20">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Gamepad2 className="w-8 h-8 text-green-400" />
          </div>
          <h1 className="custom text-4xl sm:text-5xl md:text-6xl font-black mb-6 bg-gradient-to-l from-white via-green-100 to-white bg-clip-text text-transparent leading-tight">
            درباره گیم‌هاب
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            راهنمای انتخاب، بررسی تخصصی و پاتوق گیمرهای ایرانی برای پیدا کردن بهترین بازی‌ها
          </p>
        </div>

        {/* داستان ما */}
        <div className="max-w-5xl mx-auto mb-16 sm:mb-20">
          <div className="bg-gray-900/40 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 sm:p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <Target className="w-7 h-7 text-green-400" />
              <h2 className="text-2xl sm:text-3xl font-black text-white">داستان ما</h2>
            </div>
            <div className="space-y-4 text-gray-300 leading-relaxed text-sm sm:text-base">
              <p>
                داستان گیم‌هاب خیلی ساده و از دل علاقه شروع شد؛ ما هم درست مثل خود شما، شب‌ها و روزها پای کنسول و سیستم می‌نشستیم، با داستان هر بازی زندگی می‌کردیم و همیشه دنبال یه پاتوق صمیمی بودیم تا بتونیم با بقیه گیمرها گپ بزنیم و صادقانه از تجربه‌هامون بگیم.
              </p>
              <p>
                خیلی وقت‌ها پیش میاد که دنبال یه بازی خوب برای دانلود یا تجربه کردن می‌گردید اما نمی‌دونید چی انتخاب کنید و آیا سیستمتون می‌کشه یا نه؛ گیم‌هاب دقیقاً ساخته شده تا قبل از اینکه حجم اینترنت یا وقتتون تلف بشه، نقدها، نمرات، وضعیت کرک و نظرات واقعی بقیه رو بخونید و بهترین بازی متناسب با سلیقه‌تون رو پیدا کنید.
              </p>
              <p>
                برای همین دست به کار شدیم و گیم‌هاب رو راه‌اندازی کردیم؛ جایی که نه یه رسانه خشک و رسمی، بلکه مثل جمعی از رفقاست که کنار هم نقدها، سیستم‌ها، اخبار و راهنمای بازی‌ها رو بررسی می‌کنن و نظر تک‌تک اعضا در اون ارزشمنده.
              </p>
              <p>
                خیلی خوشحالیم که امروز شما هم کنار ما هستید. هدف ما اینه که با کمک و همراهی خودتون، بهترین و باحال‌ترین جامعه گیمری رو بسازیم و هر روز این جمع رو صمیمی‌تر کنیم!
              </p>
            </div>
          </div>
        </div>

        {/* آمار */}
        <div className="max-w-6xl mx-auto mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-black text-center text-white mb-8 sm:mb-12">گیم‌هاب در یک نگاه</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 sm:p-8 hover:border-green-500/30 transition-all duration-300 text-center"
                >
                  <div className="bg-green-500/10 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 border border-green-500/20">
                    <Icon className="w-6 h-6 text-green-400" />
                  </div>
                  {isLoading ? (
                    <div className="h-9 w-24 bg-gray-800/80 rounded-xl mx-auto mb-2 animate-pulse"></div>
                  ) : (
                    <div className="text-3xl sm:text-4xl font-black text-green-400 mb-2 font-mono">{stat.number}</div>
                  )}
                  <div className="text-gray-400 text-sm sm:text-base font-bold">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ارزش‌ها و ویژگی‌های ما */}
        <div className="max-w-6xl mx-auto mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-black text-center text-white mb-8 sm:mb-12">ارزش‌ها و اهداف گیم‌هاب</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 sm:p-8 hover:border-green-500/30 hover:bg-gray-900/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="bg-green-500/10 w-12 h-12 flex items-center justify-center p-2 rounded-xl border border-green-500/20 mb-4">
                      <Icon className="w-6 h-6 text-green-400" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-white mb-2 sm:mb-3">{value.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm">{value.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* تیم ما */}
        <div className="max-w-6xl mx-auto mb-16 sm:mb-20">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">تیم ما</h2>
            <p className="text-gray-400 text-sm sm:text-base">تیم گیم‌هاب همواره در حال بزرگ‌تر شدن و رشد است</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div
                key={index}
                className={`backdrop-blur-sm rounded-2xl p-6 transition-all duration-300 text-center flex flex-col justify-between ${
                  member.isComingSoon
                    ? 'bg-gray-900/20 border-2 border-dashed border-green-500/30 hover:border-green-400/60'
                    : 'bg-gray-900/30 border border-gray-800 hover:border-green-500/40 hover:bg-gray-900/50'
                }`}
              >
                <div>
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full mx-auto mb-4 flex items-center justify-center border-2 border-green-500/30 shadow-[0_0_20px_rgba(74,222,128,0.1)]">
                    {member.isComingSoon ? (
                      <UserPlus className="w-10 h-10 sm:w-12 sm:h-12 text-green-400 animate-pulse" />
                    ) : (
                      <Users className="w-10 h-10 sm:w-12 sm:h-12 text-green-400" />
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-white mb-1">{member.name}</h3>
                  <p className="text-green-400 text-xs sm:text-sm font-bold mb-3">{member.role}</p>
                </div>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        {!isLoggedIn && (
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden bg-gradient-to-r from-green-500/10 via-emerald-500/10 to-green-500/10 border border-green-500/30 rounded-3xl p-8 sm:p-12">
              <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-green-500/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 sm:w-64 sm:h-64 bg-emerald-500/20 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 text-center">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4">
                  بخشی از جامعه ما باش!
                </h3>
                <p className="text-gray-300 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
                  همین الان ثبت‌نام کن و شروع کن به نوشتن نقدهات، امتیاز دادن به بازی‌ها و تبادل نظر با هزاران گیمر دیگه
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    href="/register"
                    className="w-full sm:w-auto inline-block bg-gradient-to-r from-green-500 to-emerald-500 text-black px-8 py-4 rounded-xl font-black hover:from-green-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_0_30px_rgba(74,222,128,0.4)] hover:scale-105 text-center"
                  >
                    ثبت‌نام رایگان
                  </Link>
                  <Link
                    href="/support"
                    className="w-full sm:w-auto inline-block bg-gray-800/50 border border-gray-700 text-white px-8 py-4 rounded-xl font-bold hover:border-green-500/50 transition-all duration-300 text-center"
                  >
                    تماس با ما
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
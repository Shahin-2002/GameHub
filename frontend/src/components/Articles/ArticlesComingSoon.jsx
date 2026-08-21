'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Newspaper,
  Sparkles,
  BookOpen,
  Gamepad2,
  Bell,
  ArrowLeft,
  Flame,
  Clock,
  Layers,
  ChevronLeft,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { showToast } from '@/utils/swal';

const UPCOMING_TOPICS = [
  {
    title: 'بررسی ریشه‌ای سبک سولز و تاثیر هیدتاکا میازاکی بر صنعت گیم',
    category: 'پرونده ویژه',
    readTime: '۱۲ دقیقه مطالعه',
    icon: Flame,
    color: 'from-orange-500/20 to-red-500/20 text-orange-400 border-orange-500/30',
  },
  {
    title: 'راهنمای جامع بهینه‌سازی سخت‌افزار برای بازی‌های نسل نهم',
    category: 'راهنمای فنی',
    readTime: '۸ دقیقه مطالعه',
    icon: Layers,
    color: 'from-green-500/20 to-emerald-500/20 text-green-400 border-green-500/30',
  },
  {
    title: 'تاریخچه استودیو راک‌استار؛ از GTA 1 تا انقلابی به نام GTA VI',
    category: 'تاریخچه گیم',
    readTime: '۱۵ دقیقه مطالعه',
    icon: Gamepad2,
    color: 'from-yellow-500/20 to-amber-500/20 text-yellow-400 border-yellow-500/30',
  },
  {
    title: 'چرا روایت داستان‌های تعاملی آینده هنر هفتم و هشتم است؟',
    category: 'تحلیل و نقد',
    readTime: '۱۰ دقیقه مطالعه',
    icon: BookOpen,
    color: 'from-purple-500/20 to-indigo-500/20 text-purple-400 border-purple-500/30',
  },
];

export default function ArticlesComingSoon() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('error', 'لطفاً یک ایمیل معتبر وارد کنید.');
      return;
    }
    setSubscribed(true);
    showToast('success', 'ایمیل شما ثبت شد. به محض انتشار مقالات مطلع خواهید شد!');
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-green-500 selection:text-black relative overflow-hidden" dir="rtl">
      {/* نورپردازی و افکت‌های نئونی بک‌گراند */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[140px] animate-pulse"></div>
        <div
          className="absolute bottom-20 left-1/4 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[140px] animate-pulse"
          style={{ animationDelay: '2s' }}
        ></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[160px]"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-40 pb-24">
        {/* هدر بخش به‌زودی */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-black mb-6 shadow-[0_0_20px_rgba(234,179,8,0.2)] animate-pulse">
            <Sparkles className="w-4 h-4" />
            <span>مجله تخصصی و مقالات گیم‌هاب در حال آماده‌سازی</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-5 leading-tight">
            بخش مقاله‌ها و تحلیل‌های گیمینگ{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-green-400 to-emerald-400">
              به‌زودی...
            </span>
          </h1>

          <p className="text-gray-400 text-xs sm:text-base leading-relaxed max-w-2xl mx-auto">
            تیم تحریریه گیم‌هاب در حال نگارش مقالات تحلیلی عمیق، پیش‌نمایش بازی‌های مورد انتظار، آموزش‌های تخصصی و پرونده‌های ویژه دنیای ویدیو گیم است.
          </p>
        </div>

        {/* کارت فرم خبرنامه و اطلاع‌رسانی */}
        <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 sm:p-10 mb-16 shadow-[0_0_50px_rgba(0,0,0,0.6)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-right">
              <div className="flex items-center justify-center md:justify-start gap-2.5 mb-2">
                <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 shrink-0">
                  <Bell className="w-4 h-4" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white">اولین نفری باشید که باخبر می‌شوید!</h3>
              </div>
              <p className="text-gray-400 text-xs sm:text-sm">
                ایمیل خود را ثبت کنید تا به محض انتشار اولین پرونده و مقالات، اعلان دریافت کنید.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="w-full md:w-auto flex-1 max-w-md flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                placeholder="ایمیل خود را وارد کنید..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={subscribed}
                className="flex-1 bg-gray-950/80 text-white px-4 py-3 rounded-2xl border border-gray-800 text-xs sm:text-sm focus:border-green-500 focus:outline-none transition-all placeholder-gray-500"
              />
              <button
                type="submit"
                disabled={subscribed}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-black font-black rounded-2xl text-xs sm:text-sm transition-all cursor-pointer shadow-[0_0_20px_rgba(74,222,128,0.25)] hover:scale-[1.02] shrink-0 flex items-center justify-center gap-2"
              >
                {subscribed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>ثبت شد</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>اطلاع بده</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* موضوعات و مقالاتی که به‌زودی منتشر می‌شوند */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center text-green-400 shrink-0">
              <Newspaper className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white">عناوین در دست تالیف و آماده‌سازی</h2>
              <p className="text-[11px] text-gray-500">نگاهی اجمالی به مقالاتی که به زودی در دسترس شما قرار می‌گیرند</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {UPCOMING_TOPICS.map((topic, idx) => {
              const Icon = topic.icon;
              return (
                <div
                  key={idx}
                  className="bg-gray-900/30 backdrop-blur-sm border border-gray-800/80 rounded-2xl p-5 hover:border-gray-700 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold border bg-gradient-to-r ${topic.color}`}>
                        {topic.category}
                      </span>
                      <div className="flex items-center gap-1 text-gray-500 text-[11px]">
                        <Clock className="w-3 h-3" />
                        <span>{topic.readTime}</span>
                      </div>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-green-400 transition-colors line-clamp-2 leading-snug mb-3">
                      {topic.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-800/60 text-[11px] text-gray-500">
                    <span className="flex items-center gap-1 text-yellow-400/90 font-bold">
                      <Sparkles className="w-3 h-3" />
                      <span>در حال نگارش</span>
                    </span>
                    <span className="text-gray-600 font-mono">GameHub Editorial</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* دکمه بازگشت به کاتالوگ یا صفحه اصلی */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/games"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-900 hover:bg-gray-800 text-white font-bold rounded-2xl text-xs sm:text-sm transition-all border border-gray-800 hover:border-gray-700 cursor-pointer shadow-lg"
          >
            <Gamepad2 className="w-4 h-4 text-green-400" />
            <span>مشاهده کاتالوگ بازی‌ها</span>
          </Link>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-black font-black rounded-2xl text-xs sm:text-sm transition-all cursor-pointer shadow-[0_0_25px_rgba(74,222,128,0.25)] hover:scale-[1.02]"
          >
            <span>بازگشت به صفحه اصلی</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  Terminal,
  ShieldAlert,
  ShieldCheck,
  Lock,
  Unlock,
  Radio,
  Binary,
  Cpu,
  Zap,
  Activity,
  ArrowLeft,
  Gamepad2,
  Bell,
  CheckCircle2,
  Send,
  RefreshCw,
  Search,
  ExternalLink,
  Flame,
} from 'lucide-react';
import { showToast } from '@/utils/swal';
import { useTheme } from '@/context/ThemeContext';

const LIVE_RADAR_ITEMS = [
  {
    title: 'بازی Grand Theft Auto VI (GTA 6)',
    protection: 'قفل سنگین Denuvo + حفاظت اختصاصی راک‌استار',
    status: 'UNCRACKED',
    statusFarsi: 'کرک نشده (امنیت بالا)',
    group: 'هنوز گروهی اعلام آمادگی نکرده',
    daysUncracked: 'در انتظار انتشار (۲۰۲۵ / ۲۰۲۶)',
    threatLevel: 'سطح امنیت: فوق‌العاده بالا',
    nfo: 'گزارش رادار: بازی با جدیدترین ویرایش ضد دستکاری دنوو عرضه خواهد شد. مانیتورینگ خودکار فعال است.',
  },
  {
    title: 'افسانه سیاه: ووکانگ (Black Myth: Wukong)',
    protection: 'قفل ضد دستکاری دنوو نسخه ۱۸',
    status: 'CRACKED',
    statusFarsi: 'کرک و بای‌پَس شد',
    group: 'روش بای‌پَس آفلاین / Denuvo Bypass',
    daysUncracked: '۱۴ روز پس از انتشار',
    threatLevel: 'شکسته شده (قابل اجرا)',
    nfo: 'گزارش رادار: نسخه کامل بازی تایید شد و افت فریم ناشی از قفل در نسخه دور زده شده تا ۸٪ کاهش یافته است.',
  },
  {
    title: 'پرسونا ۳ ریلود (Persona 3 Reload)',
    protection: 'قفل امنیتی دنوو (Denuvo DRM)',
    status: 'UNCRACKED',
    statusFarsi: 'کرک نشده',
    group: 'بدون کرکر فعال فعلی',
    daysUncracked: 'بیش از ۲۸۰ روز در انتظار',
    threatLevel: 'سطح امنیت: پایدار',
    nfo: 'گزارش رادار: قفل فعال است و تا این لحظه هیچ گروهی نسخه کرک شده رسمی منتشر نکرده است.',
  },
  {
    title: 'سایلنت هیل ۲ ریمیک (Silent Hill 2 Remake)',
    protection: 'حفاظت استیم بدون دنوو (DRM-Free)',
    status: 'CRACKED',
    statusFarsi: 'روز اول کرک شد',
    group: 'گروه RUNE / FairLight',
    daysUncracked: 'در همان ساعات اولیه انتشار',
    threatLevel: 'کاملاً باز و در دسترس',
    nfo: 'گزارش رادار: به دلیل عدم استفاده از قفل دنوو، بازی بدون افت کیفیت و به صورت کامل منتشر شد.',
  },
  {
    title: 'دراگون کوئست ۳ نسخه HD-2D',
    protection: 'قفل دنوو اسکوئر انیکس نسخه ۱۹',
    status: 'UNCRACKED',
    statusFarsi: 'در صف بررسی کرک',
    group: 'در صف گروه‌های فعال',
    daysUncracked: 'به‌تازگی منتشر شده',
    threatLevel: 'تحت نظارت زنده',
    nfo: 'گزارش رادار: سیستم تست یکپارچگی حافظه فعال است و بازی به محض شکسته شدن قفل اطلاع‌رسانی می‌شود.',
  },
  {
    title: 'خدای جنگ: رگناروک نسخه کامپیوتر (God of War Ragnarök)',
    protection: 'قفل نرم‌افزاری پلی‌استیشن PC',
    status: 'CRACKED',
    statusFarsi: 'روز اول کرک شد',
    group: 'گروه معتبر RUNE',
    daysUncracked: 'روز اول عرضه',
    threatLevel: 'کاملاً شکسته شده',
    nfo: 'گزارش رادار: قفل اتصال اجباری به شبکه PSN با موفقیت برداشته شد و نسخه پایدار در دسترس قرار دارد.',
  },
];

export default function CrackedGamesComingSoon() {
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalEmail, setTerminalEmail] = useState('');
  const [isNotified, setIsNotified] = useState(false);
  const [selectedGame, setSelectedGame] = useState(LIVE_RADAR_ITEMS[0]);
  const [radarFilter, setRadarFilter] = useState('ALL');

  const { isDark } = useTheme();

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    if (!terminalEmail.trim() || !terminalEmail.includes('@')) {
      showToast('error', 'خطا در ورودی: لطفاً یک ایمیل صحیح وارد کنید.');
      return;
    }
    setIsNotified(true);
    showToast(
      'success',
      terminalInput.trim()
        ? `ردیاب فعال شد: پایش بازی «${terminalInput}» به سامانه اعلان کرک گیم‌هاب افزوده شد.`
        : 'رادار فعال شد: به محض کرک شدن بازی‌های جدید به شما ایمیل ارسال خواهد شد.'
    );
    setTerminalEmail('');
    setTerminalInput('');
  };

  const filteredItems = LIVE_RADAR_ITEMS.filter((item) => {
    if (radarFilter === 'ALL') return true;
    return item.status === radarFilter;
  });

  return (
    <div className={`min-h-screen bg-transparent selection:bg-green-500 selection:text-black relative overflow-hidden ${isDark ? 'text-slate-100' : 'text-slate-800'}`} dir="rtl">
      {/* گرید و هاله‌های نئونی گیمینگ پس‌زمینه (آبی، قرمز، سبز) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 bg-cyber-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70"></div>
        {/* هاله سبز مرکزی بالا */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-green-500/15 rounded-full blur-[120px]"></div>
        {/* هاله آبی گیمینگی سمت راست */}
        <div className="absolute top-28 -right-20 w-[550px] h-[550px] bg-blue-500/15 rounded-full blur-[140px] animate-pulse"></div>
        {/* هاله قرمز/زرشکی گیمینگی سمت چپ */}
        <div
          className="absolute top-1/3 -left-20 w-[500px] h-[500px] bg-rose-500/15 rounded-full blur-[140px] animate-pulse"
          style={{ animationDelay: '2s' }}
        ></div>
        {/* هاله نیلی پایین */}
        <div
          className="absolute bottom-20 right-1/4 w-[450px] h-[450px] bg-indigo-500/10 rounded-full blur-[130px] animate-pulse"
          style={{ animationDelay: '3.5s' }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20">
        {/* نوار وضعیت سیستم بالا (System Status Banner) */}
        <div className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3.5 sm:p-4 mb-8 backdrop-blur-xl shadow-md border text-xs ${
          isDark 
            ? 'bg-slate-900/80 border-slate-800 text-slate-200' 
            : 'bg-white/95 border-slate-200 text-slate-800 shadow-sm'
        }`}>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="font-black tracking-wide">سامانه ردیابی قفل و کرک‌واچ گیم‌هاب</span>
            </div>
            <span className="text-slate-400 hidden sm:inline">|</span>
            <span className="text-slate-500 hidden sm:inline">رادار دنوو: آنلاین و فعال</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-amber-500 font-bold flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>پایگاه داده در حال تکمیل و راه‌اندازی است</span>
            </span>
          </div>
        </div>

        {/* هدر صفحه */}
        <div className={`mb-10 text-center md:text-right flex flex-col md:flex-row items-center justify-between gap-6 border-b pb-8 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
          <div>
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-3 shadow-sm backdrop-blur-md ${
              isDark 
                ? 'bg-blue-500/10 border-blue-500/25 text-blue-400' 
                : 'bg-blue-50 border-blue-200 text-blue-600'
            }`}>
              <Terminal className="w-3.5 h-3.5 text-blue-500" />
              <span className="font-bold text-xs">داشبورد رهگیری وضعیت امنیت و قفل بازی‌های کامپیوتر</span>
            </div>
            <h1 className={`text-3xl sm:text-5xl font-black tracking-tight mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              مرکز پایش و <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600">وضعیت کرک بازی‌ها</span>
            </h1>
            <p className={`text-xs sm:text-sm max-w-2xl leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              بررسی شبانه‌روزی قفل‌های امنیتی دنوو (Denuvo)، تاریخچه کرک شدن عناوین PC، گروه‌های معتبر نفوذ و اطلاع‌رسانی پیامکی/ایمیلی به محض شکسته‌شدن قفل بازی‌ها.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className={`px-4 py-2.5 rounded-2xl border font-black text-xs sm:text-sm animate-pulse flex items-center gap-2 shadow-sm ${
              isDark 
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                : 'bg-amber-50 border-amber-200 text-amber-600'
            }`}>
              <Radio className="w-4 h-4" />
              <span>راه‌اندازی کامل: به‌زودی</span>
            </span>
          </div>
        </div>

        {/* بخش تعاملی دو ستونه: ترمینال لاگین رادار + پنل بازرسی امنیتی */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          {/* ستون راست: کنسول هوشمند درخواست اعلان کرک */}
          <div className={`lg:col-span-7 rounded-3xl p-5 sm:p-7 backdrop-blur-2xl shadow-lg border flex flex-col justify-between ${
            isDark 
              ? 'bg-slate-900/80 border-slate-800' 
              : 'bg-white/95 border-slate-200'
          }`}>
            <div>
              {/* هدر پنجره کنسول */}
              <div className={`flex items-center justify-between pb-3 mb-4 border-b text-xs ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  <span className={`font-bold mr-2 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>کنسول اعلان خودکار وضعیت قفل</span>
                </div>
                <span className="text-emerald-500 font-mono text-[11px] font-bold">وضعیت: آماده دریافت دستور</span>
              </div>

              {/* لاگ‌های توضیحی به زبان روان */}
              <div className={`space-y-2.5 text-xs sm:text-sm mb-6 leading-relaxed p-4 rounded-2xl border ${
                isDark 
                  ? 'bg-slate-950/80 border-slate-800 text-slate-300' 
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}>
                <p className="text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                  <span className="text-slate-400 font-mono">[سیستم]</span>
                  <span>رادار هوشمند گیم‌هاب به صورت پیوسته تغییرات قفل‌های Denuvo و Steam را پایش می‌کند.</span>
                </p>
                <p className="text-amber-600 dark:text-amber-400 flex items-center gap-2">
                  <span className="text-slate-400 font-mono">[اعلان]</span>
                  <span>می‌توانید نام هر بازی را وارد کنید تا به محض کرک شدن نسخه کامل، بلافاصله مطلع شوید.</span>
                </p>
                <p className={`flex items-center gap-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  <span className="text-slate-400 font-mono">[اطلاعیه]</span>
                  <span>تمامی نسخه‌های معرفی شده پس از تست کامل سلامت فایل و بدون بدافزار تایید می‌شوند.</span>
                </p>
              </div>
            </div>

            {/* فرم ثبت بازی و دریافت نوتیفیکیشن */}
            <form onSubmit={handleTerminalSubmit} className={`rounded-2xl p-4 sm:p-5 text-xs border ${
              isDark 
                ? 'bg-slate-950/90 border-slate-800' 
                : 'bg-slate-100/90 border-slate-200'
            }`}>
              <div className="text-blue-500 font-bold mb-3 flex items-center gap-2 text-xs sm:text-sm">
                <Zap className="w-4 h-4 text-blue-500" />
                <span>فعال‌سازی اطلاع‌رسانی خودکار برای بازی دلخواه شما:</span>
              </div>

              <div className="space-y-3">
                <div className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border focus-within:border-blue-500 transition-colors ${
                  isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-300'
                }`}>
                  <span className="text-blue-500 font-bold text-xs shrink-0">نام بازی:</span>
                  <input
                    type="text"
                    placeholder="مثال: GTA 6 یا Persona 3 یا Dragon's Dogma 2..."
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    disabled={isNotified}
                    className={`flex-1 bg-transparent focus:outline-none text-xs min-w-0 ${isDark ? 'text-white placeholder-slate-500' : 'text-slate-900 placeholder-slate-400'}`}
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-2.5">
                  <div className={`flex-1 w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl border focus-within:border-blue-500 transition-colors ${
                    isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-300'
                  }`}>
                    <span className="text-blue-500 font-bold text-xs shrink-0">ایمیل شما:</span>
                    <input
                      type="email"
                      placeholder="ایمیل خود را برای دریافت خبر کرک وارد کنید..."
                      value={terminalEmail}
                      onChange={(e) => setTerminalEmail(e.target.value)}
                      disabled={isNotified}
                      className={`flex-1 bg-transparent focus:outline-none text-xs min-w-0 ${isDark ? 'text-white placeholder-slate-500' : 'text-slate-900 placeholder-slate-400'}`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isNotified}
                    className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 via-emerald-500 to-green-500 hover:from-blue-500 hover:to-green-400 text-white font-black rounded-xl text-xs transition-all cursor-pointer shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:scale-[1.02] shrink-0 flex items-center justify-center gap-2"
                  >
                    {isNotified ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>درخواست ثبت شد</span>
                      </>
                    ) : (
                      <>
                        <Bell className="w-4 h-4" />
                        <span>ثبت در رادار اعلان</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* ستون چپ: پنل بازرس امنیتی و گزارش کارشناسی قفل */}
          <div className={`lg:col-span-5 rounded-3xl p-5 sm:p-6 backdrop-blur-2xl shadow-lg border flex flex-col justify-between ${
            isDark 
              ? 'bg-slate-900/80 border-slate-800' 
              : 'bg-white/95 border-slate-200'
          }`}>
            <div>
              <div className={`flex items-center justify-between pb-3 mb-4 border-b text-xs ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                <span className={`font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  <Binary className="w-4 h-4 text-blue-500" />
                  <span>بررسی مشخصات فنی و قفل بازی</span>
                </span>
                <span
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                    selectedGame.status === 'CRACKED'
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                      : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30'
                  }`}
                >
                  {selectedGame.threatLevel}
                </span>
              </div>

              <h3 className={`text-lg sm:text-xl font-black mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {selectedGame.title}
              </h3>

              <div className={`space-y-3 text-xs p-4 rounded-2xl border mb-4 ${
                isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-bold">نوع قفل امنیتی:</span>
                  <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{selectedGame.protection}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-bold">وضعیت انتشار کرک:</span>
                  <span className={selectedGame.status === 'CRACKED' ? 'text-emerald-500 font-black' : 'text-rose-500 font-black'}>
                    {selectedGame.status === 'CRACKED' ? '✓ کرک شده و آماده بازی' : '✗ در انتظار کرک شدن'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-bold">گروه منتشرکننده:</span>
                  <span className="text-blue-500 font-bold">{selectedGame.group}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-bold">مدت زمان تا کرک:</span>
                  <span className="text-amber-500 font-bold">{selectedGame.daysUncracked}</span>
                </div>
              </div>

              {/* یادداشت کارشناسی رادار (به‌طور کامل بازطراحی شده و هماهنگ با تم) */}
              <div className={`p-4 rounded-2xl border text-xs leading-relaxed transition-colors ${
                isDark
                  ? 'bg-blue-950/30 border-blue-500/30 text-slate-300'
                  : 'bg-blue-50/90 border-blue-200/90 text-slate-700 shadow-sm'
              }`}>
                <span className="text-blue-600 dark:text-blue-400 font-black block mb-1.5 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>توضیحات و گزارش کارشناسی رادار:</span>
                </span>
                <p className="leading-relaxed">{selectedGame.nfo}</p>
              </div>
            </div>

            <div className={`pt-4 border-t mt-4 text-[11px] flex items-center justify-between ${
              isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
            }`}>
              <span>جهت بررسی سایر بازی‌ها، از لیست پایین انتخاب کنید</span>
              <span className="text-emerald-500 font-bold">انتخاب شده</span>
            </div>
          </div>
        </div>

        {/* لیست بازی‌های تحت نظارت رادار با فیلتر سریع */}
        <div className={`rounded-3xl p-5 sm:p-7 mb-12 backdrop-blur-xl shadow-lg border ${
          isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white/95 border-slate-200'
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 shrink-0">
                <Radio className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
              </div>
              <div>
                <h2 className={`text-base sm:text-lg font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>فهرست بازی‌های تحت نظارت رادار کرک‌واچ</h2>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>برای مشاهده مشخصات امنیتی و یادداشت روی هر بازی کلیک کنید</p>
              </div>
            </div>

            {/* کلیدهای فیلتر فارسی */}
            <div className={`flex items-center gap-2 p-1 rounded-2xl border text-xs ${
              isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}>
              <button
                onClick={() => setRadarFilter('ALL')}
                className={`px-3.5 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  radarFilter === 'ALL' 
                    ? (isDark ? 'bg-slate-800 text-white shadow-md' : 'bg-white text-slate-900 shadow-sm') 
                    : (isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900')
                }`}
              >
                همه ({LIVE_RADAR_ITEMS.length})
              </button>
              <button
                onClick={() => setRadarFilter('CRACKED')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  radarFilter === 'CRACKED' 
                    ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/40 shadow-sm' 
                    : (isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900')
                }`}
              >
                <Unlock className="w-3.5 h-3.5" />
                <span>کرک شده</span>
              </button>
              <button
                onClick={() => setRadarFilter('UNCRACKED')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  radarFilter === 'UNCRACKED' 
                    ? 'bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/40 shadow-sm' 
                    : (isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900')
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>کرک نشده</span>
              </button>
            </div>
          </div>

          {/* ردیف‌های کارت‌های رادار */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredItems.map((item, idx) => {
              const isSelected = selectedGame.title === item.title;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedGame(item)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                    isSelected
                      ? (isDark ? 'bg-blue-500/15 border-blue-500/60 shadow-[0_0_25px_rgba(59,130,246,0.25)]' : 'bg-blue-50/90 border-blue-400 shadow-md')
                      : (isDark ? 'bg-slate-950/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60' : 'bg-slate-50/80 border-slate-200 hover:border-slate-300 hover:bg-white')
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="overflow-hidden">
                      <h4 className={`font-black text-sm truncate ${isDark ? 'text-white' : 'text-slate-900'}`} title={item.title}>
                        {item.title}
                      </h4>
                      <span className={`text-[11px] block truncate mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {item.protection}
                      </span>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold shrink-0 border ${
                        item.status === 'CRACKED'
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                          : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30'
                      }`}
                    >
                      {item.status === 'CRACKED' ? 'کرک شد' : 'کرک نشده'}
                    </span>
                  </div>

                  <div className={`flex items-center justify-between text-[11px] pt-2 border-t ${
                    isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
                  }`}>
                    <span className="truncate max-w-[140px] text-slate-400">{item.group}</span>
                    <span className="font-bold">{item.daysUncracked}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* دکمه‌های ناوبری بازگشت */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/games"
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 font-bold rounded-2xl text-xs sm:text-sm transition-all border shadow-sm ${
              isDark 
                ? 'bg-slate-900 hover:bg-slate-800 text-white border-slate-800 hover:border-slate-700' 
                : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200 hover:border-slate-300'
            }`}
          >
            <Gamepad2 className="w-4 h-4 text-emerald-500" />
            <span>مشاهده کاتالوگ و نقد بازی‌ها</span>
          </Link>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 via-emerald-500 to-green-500 hover:from-blue-500 hover:to-green-400 text-white font-black rounded-2xl text-xs sm:text-sm transition-all cursor-pointer shadow-[0_0_25px_rgba(59,130,246,0.25)] hover:scale-[1.02]"
          >
            <span>بازگشت به صفحه اصلی</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

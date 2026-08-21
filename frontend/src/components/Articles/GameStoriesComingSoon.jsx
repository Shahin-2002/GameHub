'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Sparkles,
  Gamepad2,
  Bell,
  ArrowLeft,
  Flame,
  Clock,
  Send,
  CheckCircle2,
  Feather,
  Film,
  Crown,
  Search,
  Check,
} from 'lucide-react';
import { showToast } from '@/utils/swal';

const FEATURED_STORIES_TEASER = [
  {
    title: 'داستان کامل Red Dead Redemption 2؛ رستگاری آرتور مورگان و سقوط گنگ داچ',
    game: 'Red Dead Redemption 2',
    tag: 'داستان اصلی و پایان‌بندی',
    summary: 'بررسی مو به موی سرنوشت اعضای گنگ ون در لیند، تحول شخصیتی آرتور و ارتباط عمیق آن با نسخه اول.',
    icon: Flame,
    color: 'from-red-500/20 to-orange-500/20 text-red-400 border-red-500/30',
    badge: 'پرونده حماسی',
    readTime: '۲۵ دقیقه مطالعه',
  },
  {
    title: 'لور و داستان الدن رینگ (Elden Ring)؛ ملکه ماریکا، شاترد رینگ و سرنوشت راکت',
    game: 'Elden Ring',
    tag: 'تحلیل لور و اساطیر',
    summary: 'رمزگشایی از داستان پیچیده دنیای Lands Between، خدایان بیرونی، تبار دمی‌گادها و رازهای پنهان بازی.',
    icon: Crown,
    color: 'from-yellow-500/20 to-amber-500/20 text-yellow-400 border-yellow-500/30',
    badge: 'اسطوره‌شناسی',
    readTime: '۳۰ دقیقه مطالعه',
  },
  {
    title: 'داستان فرنچایز The Last of Us؛ چرخه بی‌پایان انتقام، بخشش و بقا',
    game: 'The Last of Us Part 1 & 2',
    tag: 'روایت کامل و تحلیل کاراکتر',
    summary: 'سفر احساسی جوئل و الی، عواقب تصمیمات تلخ بیمارستان فایرفلای و رویارویی تراژیک با ابی.',
    icon: Film,
    color: 'from-green-500/20 to-emerald-500/20 text-green-400 border-green-500/30',
    badge: 'تحلیل عمیق',
    readTime: '۲۰ دقیقه مطالعه',
  },
  {
    title: 'روایت اساطیری God of War؛ از خدای جنگ یونان تا رستگاری در نه قلمرو اسکاندیناوی',
    game: 'God of War Ragnarök',
    tag: 'سیر تحول داستانی',
    summary: 'چگونگی تغییر کریتوس از یک هیولای تشنه انتقام به پدری فداکار برای آترئوس و نجات راگناروک.',
    icon: Feather,
    color: 'from-blue-500/20 to-cyan-500/20 text-cyan-400 border-cyan-500/30',
    badge: 'حماسه کریتوس',
    readTime: '۱۸ دقیقه مطالعه',
  },
  {
    title: 'داستان جهان سایبرپانک 2077؛ رازهای چیپ بیومتریک رلیک و جاودانگی جانی سیلورهند',
    game: 'Cyberpunk 2077: Phantom Liberty',
    tag: 'تحلیل داستان و چندپایانی',
    summary: 'کشمکش V برای نجات از مرگ، نفوذ کمپانی آراساکا و خیانت‌های نایت‌سیتی در بسته‌ای روایی.',
    icon: Sparkles,
    color: 'from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30',
    badge: 'سایبرپانک',
    readTime: '۲۲ دقیقه مطالعه',
  },
  {
    title: 'اسطوره‌شناسی ویچر؛ سرگذشت گرالت آو ریویا و سرنوشت فرزند خون ارشد',
    game: 'The Witcher 3: Wild Hunt',
    tag: 'داستان کامل و رمان‌ها',
    summary: 'پیوند کتاب‌های آندری ساپکوفسکی با بازی سوم؛ شکار وحشی، پیشگویی ایترین و سرنوشت سیری.',
    icon: Gamepad2,
    color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30',
    badge: 'حماسه فانتزی',
    readTime: '۲۸ دقیقه مطالعه',
  },
];

export default function GameStoriesComingSoon() {
  const [email, setEmail] = useState('');
  const [requestedStory, setRequestedStory] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmitNotify = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('error', 'لطفاً یک ایمیل معتبر وارد کنید.');
      return;
    }
    setSubscribed(true);
    showToast(
      'success',
      requestedStory.trim()
        ? `درخواست داستان بازی «${requestedStory}» و ایمیل شما با موفقیت ثبت شد.`
        : 'ایمیل شما ثبت شد. با انتشار اولین داستان‌ها مطلع خواهید شد.'
    );
    setEmail('');
    setRequestedStory('');
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-100 selection:bg-green-500 selection:text-black relative overflow-hidden" dir="rtl">
      {/* بک‌گراند نئونی و مه غلیظ */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 bg-cyber-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70"></div>
        <div className="absolute top-24 right-1/4 w-[550px] h-[550px] bg-green-500/15 rounded-full blur-[150px] animate-pulse"></div>
        <div
          className="absolute bottom-24 left-1/4 w-[550px] h-[550px] bg-amber-500/10 rounded-full blur-[150px] animate-pulse"
          style={{ animationDelay: '2s' }}
        ></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[180px]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-40 pb-24">
        {/* هدر صفحه */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-black mb-6 shadow-[0_0_20px_rgba(234,179,8,0.2)] animate-pulse">
            <BookOpen className="w-4 h-4" />
            <span>بخش روایت و داستان کامل بازی‌ها در حال تدوین</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-5 leading-tight">
            داستان و روایت کامل بازی‌ها{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-green-400 to-emerald-400">
              به‌زودی...
            </span>
          </h1>

          <p className="text-gray-400 text-xs sm:text-base leading-relaxed max-w-2xl mx-auto">
            توضیحات عمیق، روایت قدم‌به‌قدم، موشکافی پایان‌بندی‌ها، پیشینه کاراکترها و لور (Lore) پنهان برترین بازی‌های تاریخ به زودی با قلمی شیوا و جذاب در گیم‌هاب منتشر می‌شود.
          </p>
        </div>

        {/* باکس ثبت ایمیل و درخواست داستان بازی دلخواه */}
        <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 sm:p-10 mb-16 shadow-[0_0_50px_rgba(0,0,0,0.6)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-green-500/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 shrink-0">
                <Feather className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white">داستان کدام بازی را بیشتر می‌خواهید؟</h3>
                <p className="text-gray-400 text-xs sm:text-sm">
                  نام بازی مورد نظر و ایمیل خود را بنویسید تا داستان آن در اولویت تحریریه گیم‌هاب قرار گیرد.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmitNotify} className="grid grid-cols-1 sm:grid-cols-12 gap-3 mt-6">
              <div className="sm:col-span-5">
                <input
                  type="text"
                  placeholder="نام بازی مورد علاقه (مثال: Silent Hill 2, Bioshock)..."
                  value={requestedStory}
                  onChange={(e) => setRequestedStory(e.target.value)}
                  disabled={subscribed}
                  className="w-full bg-gray-950/80 text-white px-4 py-3.5 rounded-2xl border border-gray-800 text-xs sm:text-sm focus:border-green-500 focus:outline-none transition-all placeholder-gray-500"
                />
              </div>

              <div className="sm:col-span-4">
                <input
                  type="email"
                  placeholder="ایمیل شما برای دریافت نوتیفیکیشن..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={subscribed}
                  className="w-full bg-gray-950/80 text-white px-4 py-3.5 rounded-2xl border border-gray-800 text-xs sm:text-sm focus:border-green-500 focus:outline-none transition-all placeholder-gray-500"
                />
              </div>

              <div className="sm:col-span-3">
                <button
                  type="submit"
                  disabled={subscribed}
                  className="w-full h-full py-3.5 px-5 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-black font-black rounded-2xl text-xs sm:text-sm transition-all cursor-pointer shadow-[0_0_20px_rgba(74,222,128,0.25)] hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  {subscribed ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>ثبت شد</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>ثبت درخواست و اعلان</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* لیست عناوین داستانی در حال نگارش */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center text-green-400 shrink-0">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white">پرونده‌ها و داستان‌های در دست تالیف</h2>
              <p className="text-[11px] text-gray-500">مجموعه داستان‌های کاملی که به‌زودی در گیم‌هاب قرار خواهند گرفت</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURED_STORIES_TEASER.map((story, idx) => {
              const Icon = story.icon;
              return (
                <div
                  key={idx}
                  className="bg-gray-900/30 backdrop-blur-sm border border-gray-800/80 rounded-3xl p-5 hover:border-green-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold border bg-gradient-to-r ${story.color}`}>
                        {story.badge}
                      </span>
                      <div className="flex items-center gap-1 text-gray-500 text-[11px]">
                        <Clock className="w-3 h-3" />
                        <span>{story.readTime}</span>
                      </div>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-green-400 transition-colors line-clamp-2 leading-snug mb-2">
                      {story.title}
                    </h3>

                    <p className="text-gray-400 text-xs line-clamp-3 leading-relaxed mb-4">
                      {story.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-800/60 text-[11px]">
                    <span className="text-yellow-400/90 font-bold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>به‌زودی</span>
                    </span>
                    <span className="text-gray-500 font-mono text-[10px]">{story.game}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* دکمه‌های ناوبری سریع */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/games"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-900 hover:bg-gray-800 text-white font-bold rounded-2xl text-xs sm:text-sm transition-all border border-gray-800 hover:border-gray-700 cursor-pointer shadow-lg"
          >
            <Gamepad2 className="w-4 h-4 text-green-400" />
            <span>مشاهده کاتالوگ و نقد بازی‌ها</span>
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

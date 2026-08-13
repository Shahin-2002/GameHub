'use client';

import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Star,
  Calendar,
  Gamepad2,
  Monitor,
  Award,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  ThumbsUp,
  Share2,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  CheckCircle2,
  XCircle,
  Cpu,
  HardDrive,
  Home,
  Check,
  Send,
  ArrowLeft,
} from 'lucide-react';
import { GAMES_DATABASE, DEFAULT_FALLBACK_GAME } from './gameData';

export default function GameDetailPage() {
  const params = useParams();
  const gameId = params?.id ? Number(params.id) : 1;

  const game = useMemo(() => {
    return GAMES_DATABASE[gameId] || DEFAULT_FALLBACK_GAME;
  }, [gameId]);

  const [activeTab, setActiveTab] = useState('review');
  const [selectedImage, setSelectedImage] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // فرم ثبت نظر
  const [newComment, setNewComment] = useState('');
  const [userRating, setUserRating] = useState(10);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewsList, setReviewsList] = useState(game.userReviews || []);

  const getScoreColor = (score) => {
    if (score >= 9) return 'text-green-400';
    if (score >= 7.5) return 'text-yellow-400';
    return 'text-orange-400';
  };

  const getScoreBadgeBg = (score) => {
    if (score >= 9) return 'bg-green-500/10 border-green-500/30 text-green-400';
    if (score >= 7.5) return 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400';
    return 'bg-orange-500/10 border-orange-500/30 text-orange-400';
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % game.screenshots.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + game.screenshots.length) % game.screenshots.length);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newReviewObj = {
      id: Date.now(),
      user: 'شما (کاربر مهمان)',
      avatar: '🌟',
      score: userRating,
      date: 'لحظاتی پیش',
      badge: 'کاربر گیم‌هاب',
      text: newComment,
      likes: 0,
    };

    setReviewsList([newReviewObj, ...reviewsList]);
    setNewComment('');
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-green-500 selection:text-black overflow-x-hidden" dir="rtl">
      {/* بک‌دراپ سینمایی پس‌زمینه */}
      <div className="absolute top-0 left-0 right-0 h-[380px] sm:h-[520px] overflow-hidden pointer-events-none z-0">
        <img
          src={game.cover}
          alt={game.title}
          className="w-full h-full object-cover blur-2xl opacity-20 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 sm:pb-20">
        {/* نوار مسیرنما (Breadcrumbs) */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs md:text-sm text-gray-400 mb-4 sm:mb-6 overflow-x-auto [&::-webkit-scrollbar]:hidden whitespace-nowrap">
          <Link href="/" className="hover:text-green-400 transition-colors flex items-center gap-1 shrink-0">
            <Home className="w-3.5 h-3.5" />
            <span>خانه</span>
          </Link>
          <span>/</span>
          <Link href="/games" className="hover:text-green-400 transition-colors shrink-0">
            بازی‌ها
          </Link>
          <span>/</span>
          <span className="text-gray-200 font-bold truncate max-w-[180px] sm:max-w-none">{game.title}</span>
        </nav>

        {/* بخش معرفی و عنوان بالا */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-gray-800/80">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5 sm:mb-3">
              <span className="bg-green-500/10 border border-green-500/30 text-green-400 px-2.5 py-0.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-bold">
                {game.genre}
              </span>
              <span className="text-gray-400 text-[11px] sm:text-xs px-2.5 py-0.5 sm:py-1 rounded-lg bg-gray-900 border border-gray-800">
                {game.releaseDate}
              </span>
              <span className="text-[11px] sm:text-xs px-2.5 py-0.5 sm:py-1 rounded-lg bg-gray-900 border border-gray-800 text-yellow-400 font-bold">
                {game.ageRating}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-white via-green-100 to-gray-300 bg-clip-text text-transparent mb-2 sm:mb-3 leading-tight">
              {game.title}
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed">
              {game.tagline}
            </p>
          </div>

          {/* دکمه‌های اکشن */}
          <div className="flex items-center gap-2.5 sm:gap-3 self-stretch sm:self-start lg:self-auto">
            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                isBookmarked
                  ? 'bg-green-500/20 text-green-400 border-green-500/40 shadow-[0_0_15px_rgba(74,222,128,0.3)]'
                  : 'bg-gray-900/60 text-gray-300 border-gray-800 hover:text-white hover:border-gray-700'
              }`}
            >
              {isBookmarked ? (
                <>
                  <BookmarkCheck className="w-4 h-4 text-green-400" />
                  <span>ذخیره شد</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4" />
                  <span>نشان کردن</span>
                </>
              )}
            </button>

            <button
              onClick={handleShare}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 rounded-xl border border-gray-800 bg-gray-900/60 text-gray-300 hover:text-white hover:border-gray-700 text-xs sm:text-sm font-bold transition-all cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">کپی شد!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>اشتراک‌گذاری</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* گرید اصلی هدر: اسلایدر اسکرین‌شات‌ها + پنل نمرات و مشخصات */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-10 sm:mb-14">
          {/* سمت راست: اسلایدر و گالری تصاویر (۷ ستون) */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            <div className="relative aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-800 bg-gray-900 shadow-2xl group">
              <img
                src={game.screenshots[selectedImage] || game.cover}
                alt={game.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>

              {/* دکمه‌های ناوبری تصویر */}
              <button
                onClick={prevImage}
                aria-label="تصویر قبلی"
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 backdrop-blur-md p-2 sm:p-3 rounded-xl sm:rounded-2xl border border-white/10 text-white transition-all active:scale-95"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                onClick={nextImage}
                aria-label="تصویر بعدی"
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 backdrop-blur-md p-2 sm:p-3 rounded-xl sm:rounded-2xl border border-white/10 text-white transition-all active:scale-95"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md border border-white/10 px-2.5 py-0.5 rounded-lg text-[10px] sm:text-xs font-mono">
                {selectedImage + 1} / {game.screenshots.length}
              </div>
            </div>

            {/* تامبنیل‌های تصاویر */}
            <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden">
              {game.screenshots.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative shrink-0 w-16 h-11 sm:w-24 sm:h-16 rounded-lg sm:rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    selectedImage === idx
                      ? 'border-green-500 shadow-[0_0_15px_rgba(74,222,128,0.4)] scale-105'
                      : 'border-gray-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`تصویر ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* سمت چپ: کارت نمرات و مشخصات (۵ ستون) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 sm:gap-6">
            {/* باکس نمرات بزرگ */}
            <div className="bg-gray-950/70 border border-gray-800/80 rounded-2xl sm:rounded-3xl p-4 sm:p-6 backdrop-blur-md">
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
                {/* نمره منتقدین */}
                <div className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl border text-center ${getScoreBadgeBg(game.criticScore)}`}>
                  <div className="text-[11px] sm:text-xs font-bold mb-0.5 opacity-80">امتیاز منتقدین</div>
                  <div className="text-2xl sm:text-4xl font-black mb-0.5">{game.criticScore}</div>
                  <div className="text-[10px] sm:text-[11px] opacity-70">از ۱۰ نمره</div>
                </div>

                {/* نمره کاربران */}
                <div className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl border text-center ${getScoreBadgeBg(game.userScore)}`}>
                  <div className="text-[11px] sm:text-xs font-bold mb-0.5 opacity-80">امتیاز کاربران</div>
                  <div className="text-2xl sm:text-4xl font-black mb-0.5">{game.userScore}</div>
                  <div className="text-[10px] sm:text-[11px] opacity-70">از {game.reviewsCount} نقد</div>
                </div>
              </div>

              {/* تفکیک نمرات تخصصی */}
              <div className="space-y-2.5 sm:space-y-3 pt-3 sm:pt-4 border-t border-gray-800/80">
                <div className="text-xs font-bold text-gray-400 mb-1.5">تفکیک نمرات تخصصی:</div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">گرافیک و جلوه‌های بصری</span>
                  <span className="font-bold text-green-400 font-mono">{game.scoreBreakdown.graphics} / ۱۰</span>
                </div>
                <div className="w-full bg-gray-900 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-green-500 h-full rounded-full"
                    style={{ width: `${game.scoreBreakdown.graphics * 10}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between text-xs pt-0.5">
                  <span className="text-gray-400">گیم‌پلی و مکانیک‌ها</span>
                  <span className="font-bold text-green-400 font-mono">{game.scoreBreakdown.gameplay} / ۱۰</span>
                </div>
                <div className="w-full bg-gray-900 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-green-500 h-full rounded-full"
                    style={{ width: `${game.scoreBreakdown.gameplay * 10}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between text-xs pt-0.5">
                  <span className="text-gray-400">داستان و روایت</span>
                  <span className="font-bold text-green-400 font-mono">{game.scoreBreakdown.story} / ۱۰</span>
                </div>
                <div className="w-full bg-gray-900 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-green-500 h-full rounded-full"
                    style={{ width: `${game.scoreBreakdown.story * 10}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* کارت مشخصات فنی */}
            <div className="bg-gray-950/50 border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-5 space-y-2.5 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-gray-900">
                <span className="text-gray-400">توسعه‌دهنده:</span>
                <span className="font-bold text-white truncate max-w-[60%] text-left">{game.developer}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-gray-900">
                <span className="text-gray-400">ناشر:</span>
                <span className="font-bold text-white truncate max-w-[60%] text-left">{game.publisher}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-gray-900">
                <span className="text-gray-400">موتور بازی‌سازی:</span>
                <span className="font-bold text-white font-mono">{game.engine}</span>
              </div>
              <div className="flex items-start justify-between py-1">
                <span className="text-gray-400 mt-1">پلتفرم‌ها:</span>
                <div className="flex flex-wrap gap-1 justify-end max-w-[70%]">
                  {game.platforms.map((p) => (
                    <span
                      key={p}
                      className="bg-gray-900 text-gray-300 border border-gray-800 px-1.5 py-0.5 rounded text-[10px] sm:text-[11px] font-bold"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* تب‌های محتوایی نقد، سیستم، نظرات (Scrollable on Mobile) */}
        <div className="mb-6 sm:mb-10">
          <div className="flex items-center gap-2 sm:gap-4 border-b border-gray-800 pb-1 overflow-x-auto [&::-webkit-scrollbar]:hidden whitespace-nowrap">
            <button
              onClick={() => setActiveTab('review')}
              className={`flex items-center gap-1.5 px-4 sm:px-6 py-2.5 sm:py-3 font-black text-xs sm:text-base transition-all relative cursor-pointer shrink-0 ${
                activeTab === 'review'
                  ? 'text-green-400'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              نقد و بررسی کامل
              {activeTab === 'review' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.9)]"></div>
              )}
            </button>

            <button
              onClick={() => setActiveTab('system')}
              className={`flex items-center gap-1.5 px-4 sm:px-6 py-2.5 sm:py-3 font-black text-xs sm:text-base transition-all relative cursor-pointer shrink-0 ${
                activeTab === 'system'
                  ? 'text-green-400'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <Monitor className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              سیستم مورد نیاز PC
              {activeTab === 'system' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.9)]"></div>
              )}
            </button>

            <button
              onClick={() => setActiveTab('user-reviews')}
              className={`flex items-center gap-1.5 px-4 sm:px-6 py-2.5 sm:py-3 font-black text-xs sm:text-base transition-all relative cursor-pointer shrink-0 ${
                activeTab === 'user-reviews'
                  ? 'text-green-400'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              نظرات کاربران ({reviewsList.length})
              {activeTab === 'user-reviews' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.9)]"></div>
              )}
            </button>
          </div>
        </div>

        {/* محتوای تب نقد و بررسی */}
        {activeTab === 'review' && (
          <div className="space-y-6 sm:space-y-8">
            {/* خلاصه داستان */}
            <div className="bg-gray-900/30 border border-gray-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8">
              <h2 className="text-lg sm:text-2xl font-black text-white mb-3 sm:mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                داستان و فضا
              </h2>
              <p className="text-gray-300 leading-relaxed text-xs sm:text-base md:text-lg">
                {game.summary}
              </p>
            </div>

            {/* متن نقد تفصیلی */}
            <div className="bg-gray-900/30 border border-gray-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8">
              <h2 className="text-lg sm:text-2xl font-black text-white mb-3 sm:mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                تحلیل و بررسی تخصصی منتقد گیم‌هاب
              </h2>
              <p className="text-gray-300 leading-relaxed text-xs sm:text-base md:text-lg">
                {game.criticReview}
              </p>
            </div>

            {/* نکات مثبت و منفی */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* نکات مثبت */}
              <div className="bg-green-950/20 border border-green-500/30 rounded-2xl sm:rounded-3xl p-5 sm:p-8">
                <h3 className="text-base sm:text-xl font-black text-green-400 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  نقاط قوت بازی
                </h3>
                <ul className="space-y-2.5 sm:space-y-3">
                  {game.pros.map((pro, idx) => (
                    <li key={idx} className="flex items-start gap-2 sm:gap-3 text-gray-200 text-xs sm:text-base">
                      <span className="text-green-400 mt-0.5 shrink-0">✓</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* نکات منفی */}
              <div className="bg-red-950/20 border border-red-500/30 rounded-2xl sm:rounded-3xl p-5 sm:p-8">
                <h3 className="text-base sm:text-xl font-black text-red-400 mb-4 flex items-center gap-2">
                  <XCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                  نقاط ضعف بازی
                </h3>
                <ul className="space-y-2.5 sm:space-y-3">
                  {game.cons.map((con, idx) => (
                    <li key={idx} className="flex items-start gap-2 sm:gap-3 text-gray-200 text-xs sm:text-base">
                      <span className="text-red-400 mt-0.5 shrink-0">✗</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* جمع‌بندی نهایی */}
            <div className="bg-gradient-to-r from-gray-900 via-gray-900 to-green-950/40 border border-green-500/30 rounded-2xl sm:rounded-3xl p-5 sm:p-8">
              <h3 className="text-base sm:text-xl font-black text-white mb-2 sm:mb-3">حکم و نتیجه نهایی</h3>
              <p className="text-gray-300 leading-relaxed text-xs sm:text-base italic">
                "{game.finalVerdict}"
              </p>
            </div>
          </div>
        )}

        {/* محتوای تب سیستم مورد نیاز */}
        {activeTab === 'system' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {/* حداقل سیستم */}
            <div className="bg-gray-900/40 border border-gray-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8">
              <div className="flex items-center gap-3 mb-5 pb-3 border-b border-gray-800">
                <div className="p-2 sm:p-2.5 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400">
                  <Cpu className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-lg font-black text-white">حداقل سیستم (Minimum)</h3>
                  <span className="text-[11px] sm:text-xs text-gray-400">اجرا روی 1080p / 30FPS</span>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between py-1.5 border-b border-gray-800/60 gap-1 sm:gap-0">
                  <span className="text-gray-400">سیستم‌عامل:</span>
                  <span className="font-mono text-white text-right">{game.systemRequirements.minimum.os}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between py-1.5 border-b border-gray-800/60 gap-1 sm:gap-0">
                  <span className="text-gray-400">پردازنده (CPU):</span>
                  <span className="font-mono text-white text-right">{game.systemRequirements.minimum.cpu}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between py-1.5 border-b border-gray-800/60 gap-1 sm:gap-0">
                  <span className="text-gray-400">حافظه رم (RAM):</span>
                  <span className="font-mono text-white text-right">{game.systemRequirements.minimum.ram}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between py-1.5 border-b border-gray-800/60 gap-1 sm:gap-0">
                  <span className="text-gray-400">کارت گرافیک (GPU):</span>
                  <span className="font-mono text-white text-right">{game.systemRequirements.minimum.gpu}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between py-1.5 gap-1 sm:gap-0">
                  <span className="text-gray-400">فضای ذخیره‌سازی:</span>
                  <span className="font-mono text-white text-right">{game.systemRequirements.minimum.storage}</span>
                </div>
              </div>
            </div>

            {/* سیستم پیشنهادی */}
            <div className="bg-gray-900/40 border border-green-500/30 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-[0_0_30px_rgba(74,222,128,0.1)]">
              <div className="flex items-center gap-3 mb-5 pb-3 border-b border-gray-800">
                <div className="p-2 sm:p-2.5 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400">
                  <HardDrive className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-lg font-black text-white">سیستم پیشنهادی (Recommended)</h3>
                  <span className="text-[11px] sm:text-xs text-gray-400">اجرا روی 1440p / 4K و 60FPS</span>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between py-1.5 border-b border-gray-800/60 gap-1 sm:gap-0">
                  <span className="text-gray-400">سیستم‌عامل:</span>
                  <span className="font-mono text-white text-right">{game.systemRequirements.recommended.os}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between py-1.5 border-b border-gray-800/60 gap-1 sm:gap-0">
                  <span className="text-gray-400">پردازنده (CPU):</span>
                  <span className="font-mono text-white text-right">{game.systemRequirements.recommended.cpu}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between py-1.5 border-b border-gray-800/60 gap-1 sm:gap-0">
                  <span className="text-gray-400">حافظه رم (RAM):</span>
                  <span className="font-mono text-white text-right">{game.systemRequirements.recommended.ram}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between py-1.5 border-b border-gray-800/60 gap-1 sm:gap-0">
                  <span className="text-gray-400">کارت گرافیک (GPU):</span>
                  <span className="font-mono text-white text-right">{game.systemRequirements.recommended.gpu}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between py-1.5 gap-1 sm:gap-0">
                  <span className="text-gray-400">فضای ذخیره‌سازی:</span>
                  <span className="font-mono text-white text-right">{game.systemRequirements.recommended.storage}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* محتوای تب نظرات کاربران */}
        {activeTab === 'user-reviews' && (
          <div className="space-y-6 sm:space-y-8">
            {/* فرم ثبت نظر جدید */}
            <form onSubmit={handleAddReview} className="bg-gray-900/50 border border-gray-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8">
              <h3 className="text-lg sm:text-xl font-black text-white mb-1.5">ثبت نقد و امتیاز شما</h3>
              <p className="text-xs text-gray-400 mb-4 sm:mb-6">تجربه شخصی خود از انجام این بازی را با دیگران به اشتراک بگذارید.</p>

              {/* انتخاب ستاره‌ها از ۱ تا ۱۰ */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-gray-950/60 border border-gray-800">
                <span className="text-xs sm:text-sm text-gray-300 font-bold">امتیاز شما به بازی:</span>
                <div className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto py-1">
                  {[...Array(10)].map((_, i) => {
                    const ratingValue = i + 1;
                    return (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setUserRating(ratingValue)}
                        onMouseEnter={() => setHoverRating(ratingValue)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-0.5 sm:p-1 transition-transform hover:scale-125 cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 sm:w-5 sm:h-5 ${
                            ratingValue <= (hoverRating || userRating)
                              ? 'fill-green-400 text-green-400'
                              : 'text-gray-700'
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="text-green-400 font-black text-sm sm:text-base mr-2 font-mono shrink-0">
                    {hoverRating || userRating} / ۱۰
                  </span>
                </div>
              </div>

              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="نقاط قوت، نقاط ضعف و تجربه گیم‌پلی خود را بنویسید..."
                rows="3"
                className="w-full bg-gray-950/80 text-white p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-1 focus:ring-green-500/20 placeholder-gray-500 text-xs sm:text-sm mb-4"
              ></textarea>

              <div className="text-left">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-emerald-500 text-black px-6 py-2.5 sm:py-3 rounded-xl font-black text-xs sm:text-sm hover:from-green-400 hover:to-emerald-400 transition-all shadow-[0_0_20px_rgba(74,222,128,0.3)] inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>ارسال نقد و نظر</span>
                </button>
              </div>
            </form>

            {/* لیست نظرات */}
            <div className="space-y-3 sm:space-y-4">
              {reviewsList.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-gray-900/30 border border-gray-800 hover:border-gray-700 rounded-2xl sm:rounded-3xl p-4 sm:p-6 transition-all"
                >
                  <div className="flex items-start justify-between mb-3 gap-2">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gray-800 flex items-center justify-center text-xl sm:text-2xl border border-gray-700 shrink-0">
                        {rev.avatar}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-bold text-white text-xs sm:text-base">{rev.user}</span>
                          {rev.badge && (
                            <span className="text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                              {rev.badge}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] sm:text-xs text-gray-500">{rev.date}</span>
                      </div>
                    </div>

                    <div className={`px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-lg sm:rounded-xl border font-black text-xs sm:text-base shrink-0 ${getScoreBadgeBg(rev.score)}`}>
                      {rev.score} / ۱۰
                    </div>
                  </div>

                  <p className="text-gray-300 leading-relaxed text-xs sm:text-sm mb-3">
                    {rev.text}
                  </p>

                  <div className="flex items-center gap-4 text-[11px] sm:text-xs text-gray-400 pt-2.5 border-t border-gray-800/60">
                    <button className="flex items-center gap-1.5 hover:text-green-400 transition-colors cursor-pointer">
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{rev.likes} نفر پسندیدند</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* بازی‌های مرتبط و پیشنهادی */}
        <div className="mt-14 sm:mt-20 pt-8 sm:pt-10 border-t border-gray-800">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h3 className="text-lg sm:text-2xl font-black text-white">عناوین مشابه و پیشنهادی</h3>
            <Link href="/games" className="text-xs font-bold text-green-400 hover:text-green-300 flex items-center gap-1">
              <span>مشاهده همه بازی‌ها</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {Object.values(GAMES_DATABASE)
              .filter((g) => g.id !== game.id)
              .slice(0, 3)
              .map((relGame) => (
                <Link
                  key={relGame.id}
                  href={`/games/${relGame.id}`}
                  className="group bg-gray-900/40 border border-gray-800 hover:border-green-500/40 rounded-2xl overflow-hidden transition-all duration-300 p-3.5 sm:p-4 flex gap-3.5 sm:gap-4 items-center"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden relative shrink-0 bg-gray-800">
                    <img src={relGame.cover} alt={relGame.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] text-green-400 font-bold block mb-0.5">{relGame.genre}</span>
                    <h4 className="text-xs sm:text-sm font-bold text-white truncate group-hover:text-green-400 transition-colors">{relGame.title}</h4>
                    <div className="flex items-center gap-1 mt-1 text-xs">
                      <Star className="w-3 h-3 fill-green-400 text-green-400" />
                      <span className="font-bold text-green-400">{relGame.criticScore}</span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

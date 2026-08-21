'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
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
  ThumbsDown,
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
  Loader2,
  Film,
  Play,
  Layers,
  ShieldCheck,
  Eye,
  EyeOff,
  CornerDownLeft,
  AlertTriangle,
  X,
} from 'lucide-react';
import { showSuccessAlert, showErrorAlert, showToast } from '@/utils/swal';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';

// ایمپورت Swiper برای اسلایدر گالری لوپ
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, Thumbs, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';
import 'swiper/css/effect-fade';

const DEFAULT_FALLBACK_GAME = {
  title: 'بازی یافت نشد',
  tagline: 'اطلاعات این بازی در دسترس نیست یا حذف شده است.',
  image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&q=80',
  gallery: [],
  ratingAverage: 8.5,
  scoreBreakdown: { graphics: 8.5, gameplay: 8.5, story: 8.5, soundtrack: 8.5 },
  developer: 'گیم‌هاب',
  publisher: 'گیم‌هاب',
  engine: 'Unreal Engine',
  releaseDate: '2024',
  platforms: ['PC', 'PlayStation 5'],
  genres: ['اکشن'],
  shortDescription: 'توضیحاتی برای این بازی یافت نشد.',
  description: 'نقد و بررسی این بازی به زودی اضافه خواهد شد.',
  pros: ['گرافیک چشم‌نواز', 'گیم‌پلی روان'],
  cons: ['نیاز به سخت‌افزار قوی'],
  verdict: 'تجربه‌ای جذاب برای علاقه‌مندان به بازی‌های ویدیویی.',
  systemRequirements: {
    minimum: { os: 'Windows 10 64-bit', cpu: 'Core i5-8400', ram: '8 GB RAM', gpu: 'GTX 1060', storage: '50 GB SSD' },
    recommended: { os: 'Windows 11 64-bit', cpu: 'Core i7-12700', ram: '16 GB RAM', gpu: 'RTX 3070', storage: '70 GB NVMe SSD' },
  },
};

// کامپوننت بازگشتی نمایش دیدگاه‌ها با قابلیت پاسخ در پاسخ نامحدود (Recursive Threaded Comments)
function CommentItem({ comment, depth = 0, onReply, revealedSpoilers, toggleSpoilerReveal, isDark }) {
  const authorName = comment.user?.name || comment.creator?.name || comment.user?.username || 'کاربر گیم‌هاب';
  const avatar = comment.user?.avatar || (authorName ? authorName[0] : '🎮');
  const isCommentSpoiler = Boolean(comment.isSpoiler);
  const isRevealed = Boolean(revealedSpoilers[comment._id]);
  const hasReplies = Array.isArray(comment.replies) && comment.replies.length > 0;

  // حاشیه و تو رفتگی بر اساس عمق پاسخ (حداکثر تورفتگی برای حفظ رسپانسیو در موبایل)
  const isNested = depth > 0;

  return (
    <div
      className={`space-y-3 transition-all ${
        isNested
          ? 'mr-2 sm:mr-6 mt-3.5 pr-3 sm:pr-4 border-r-2 border-r-green-500/40'
          : isDark
          ? 'bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 sm:p-6'
          : 'bg-white/95 border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm'
      }`}
    >
      <div className={isNested ? (isDark ? 'bg-slate-950/70 border border-slate-800/80 rounded-2xl p-3.5 sm:p-4.5 space-y-3' : 'bg-slate-50 border border-slate-200 rounded-2xl p-3.5 sm:p-4.5 space-y-3') : 'space-y-3'}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div
              className={`rounded-xl flex items-center justify-center font-bold shrink-0 ${
                isNested
                  ? isDark ? 'w-8 h-8 bg-slate-900 border border-slate-800 text-xs text-slate-200' : 'w-8 h-8 bg-white border border-slate-200 text-xs text-slate-700 shadow-xs'
                  : isDark ? 'w-10 h-10 bg-green-500/10 border border-green-500/30 text-green-400 text-base' : 'w-10 h-10 bg-emerald-50 border border-emerald-300 text-emerald-700 text-base'
              }`}
            >
              {avatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={`font-bold text-xs sm:text-sm block ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {authorName}
                </span>
                {isCommentSpoiler && (
                  <span className="px-2 py-0.5 bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30 rounded-md text-[10px] font-bold flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    حاوی اسپویل
                  </span>
                )}
                {isNested && (
                  <span className="text-[10px] text-emerald-600 dark:text-green-400 font-mono hidden sm:inline-block">
                    [پاسخ]
                  </span>
                )}
              </div>
              <span className={`text-[11px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                {comment.createdAt ? new Date(comment.createdAt).toLocaleDateString('fa-IR') : 'به‌تازگی'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!comment.isAnswer && comment.score && (
              <div className={`px-2.5 py-1 rounded-lg text-xs font-black font-mono border ${
                isDark ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' : 'bg-amber-50 border-amber-200 text-amber-700'
              }`}>
                ★ {comment.score} / ۱۰
              </div>
            )}
            <button
              type="button"
              onClick={() => onReply(comment)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer border ${
                isDark 
                  ? 'bg-slate-900 hover:bg-green-500/20 text-slate-400 hover:text-green-400 border-slate-800 hover:border-green-500/40' 
                  : 'bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border-slate-200 hover:border-emerald-300'
              }`}
              title="پاسخ دادن به این دیدگاه"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">پاسخ</span>
            </button>
          </div>
        </div>

        {/* محتوای نظر با قابلیت اسپویل */}
        {isCommentSpoiler && !isRevealed ? (
          <div className="p-3.5 sm:p-4 bg-rose-500/5 border border-rose-500/20 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 text-xs">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>این دیدگاه حاوی اطلاعات حساس و اسپویل داستان بازی است!</span>
            </div>
            <button
              type="button"
              onClick={() => toggleSpoilerReveal(comment._id)}
              className="px-3 py-1.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-700 dark:text-rose-300 border border-rose-500/40 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0 self-start sm:self-auto"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>نمایش متن اسپویل</span>
            </button>
          </div>
        ) : (
          <div className="relative">
            <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              {comment.body || comment.text}
            </p>
            {isCommentSpoiler && isRevealed && (
              <div className="mt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => toggleSpoilerReveal(comment._id)}
                  className={`text-[11px] flex items-center gap-1 cursor-pointer ${isDark ? 'text-slate-500 hover:text-rose-400' : 'text-slate-400 hover:text-rose-600'}`}
                >
                  <EyeOff className="w-3 h-3" />
                  <span>مخفی کردن اسپویل</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* نمایش پاسخ‌های تو در تو به‌صورت بازگشتی (Recursive) */}
      {hasReplies && (
        <div className="space-y-3 pt-1">
          {comment.replies.map((reply, rIdx) => (
            <CommentItem
              key={reply._id || rIdx}
              comment={reply}
              depth={depth + 1}
              onReply={onReply}
              revealedSpoilers={revealedSpoilers}
              toggleSpoilerReveal={toggleSpoilerReveal}
              isDark={isDark}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function GameDetailPage() {
  const params = useParams();
  const gameId = params?.id;

  const { user, isLoggedIn } = useAuth();
  const { isDark } = useTheme();

  const [game, setGame] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('review'); // review, system, trailer, comments
  const [activeIndex, setActiveIndex] = useState(0);
  const [mainSwiper, setMainSwiper] = useState(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // نظرات و نقد کاربران
  const [reviewsList, setReviewsList] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [userRating, setUserRating] = useState(9);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSpoiler, setIsSpoiler] = useState(false);
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  // ریپلای به نظر مشخص
  const [replyToComment, setReplyToComment] = useState(null);

  // وضعیت آشکارسازی اسپویل برای هر کامنت
  const [revealedSpoilers, setRevealedSpoilers] = useState({});

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/v1';

  // تابع استانداردسازی و تمیز کردن نمایش رم
  const formatRam = (rawRam) => {
    if (!rawRam) return '۸ گیگابایت (8 GB)';
    let cleaned = String(rawRam).trim();
    // اگر "12 GB RAM" بود به "12 گیگابایت (12 GB)" یا فرمت شکیل تبدیل شود
    const match = cleaned.match(/(\d+)\s*(?:GB|گیگابایت)?/i);
    if (match) {
      const num = match[1];
      return `${num} گیگابایت (${num} GB)`;
    }
    return cleaned;
  };

  // دریافت اطلاعات کامل بازی
  useEffect(() => {
    async function fetchGame() {
      try {
        setIsLoading(true);
        const res = await fetch(`${API_URL}/catalog/${gameId}`);
        if (res.ok) {
          const data = await res.json();
          setGame(data);
        } else {
          setGame(DEFAULT_FALLBACK_GAME);
        }
      } catch {
        setGame(DEFAULT_FALLBACK_GAME);
      } finally {
        setIsLoading(false);
      }
    }

    if (gameId) {
      fetchGame();
    }
  }, [gameId, API_URL]);

  // بررسی وضعیت بوکمارک بازی توسط کاربر لاگین شده
  useEffect(() => {
    async function checkBookmark() {
      if (!isLoggedIn || !game?._id) return;
      try {
        const res = await fetch(`${API_URL}/users/profile`, {
          credentials: 'include',
        });
        if (res.ok) {
          const data = await res.json();
          const isMarked = data.bookmarks?.some(
            (b) => (b._id || b).toString() === game._id.toString()
          );
          setIsBookmarked(Boolean(isMarked));
        }
      } catch {
        // ادامه
      }
    }

    checkBookmark();
  }, [isLoggedIn, game, API_URL]);

  // دریافت دیدگاه‌های تایید شده بازی
  const fetchGameReviews = useCallback(async () => {
    if (!game?._id) return;
    try {
      const res = await fetch(`${API_URL}/comments/game/${game._id}`);
      if (res.ok) {
        const data = await res.json();
        setReviewsList(Array.isArray(data) ? data : []);
      }
    } catch {
      // ادامه
    }
  }, [game, API_URL]);

  useEffect(() => {
    fetchGameReviews();
  }, [fetchGameReviews]);

  // تاگل نمایش اسپویل
  const toggleSpoilerReveal = (commentId) => {
    setRevealedSpoilers((prev) => ({
      ...prev,
      [commentId]: !prev[commentId],
    }));
  };

  // شروع فرآیند پاسخ به یک نظر
  const handleStartReply = (comment) => {
    setReplyToComment(comment);
    // اسکرول نرم به فرم ارسال نظر
    const formElement = document.getElementById('comment-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // لغو فرآیند پاسخ
  const handleCancelReply = () => {
    setReplyToComment(null);
  };

  // ارسال دیدگاه یا پاسخ به دیدگاه
  const handleAddReview = async (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      showErrorAlert(
        'ورود به حساب کاربری الزامی است',
        'برای ثبت نقد، امتیاز یا پاسخ به دیدگاه‌ها، لطفاً ابتدا وارد حساب کاربری خود شوید.'
      );
      return;
    }

    if (!newComment.trim()) {
      showErrorAlert('خطای ورودی', 'لطفاً متن دیدگاه خود را بنویسید.');
      return;
    }

    setIsSubmittingComment(true);

    try {
      let res;
      if (replyToComment) {
        // ارسال پاسخ به دیدگاه (فرمت بک‌اند گیم‌هاب)
        res = await fetch(`${API_URL}/comments/reply/${replyToComment._id}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            text: newComment.trim(),
            isSpoiler,
          }),
        });
      } else {
        // ثبت دیدگاه اصلی جدید
        res = await fetch(`${API_URL}/comments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            game: game._id,
            body: newComment.trim(),
            score: userRating,
            isSpoiler,
          }),
        });
      }

      const data = await res.json();

      if (res.ok) {
        showSuccessAlert(
          'دیدگاه شما با موفقیت ثبت شد!',
          'نظر شما در صف تایید مدیریت گیم‌هاب قرار گرفت و پس از بازبینی منتشر خواهد شد.',
          'متشکرم'
        );
        setNewComment('');
        setIsSpoiler(false);
        setReplyToComment(null);
        fetchGameReviews();
      } else {
        showErrorAlert('خطا در ثبت', data.message || 'خطایی در ثبت دیدگاه رخ داد.');
      }
    } catch {
      showErrorAlert('خطا', 'خطای شبکه در برقراری ارتباط با سرور.');
    } finally {
      setIsSubmittingComment(false);
    }
  };

  // آدرس تصاویر
  const coverUrl = useMemo(() => {
    if (!game?.image) return DEFAULT_FALLBACK_GAME.image;
    if (game.image.startsWith('http')) return game.image;
    return `http://localhost:5000/games/covers/${game.image}`;
  }, [game]);

  const allScreenshots = useMemo(() => {
    const list = [];
    if (coverUrl) list.push(coverUrl);
    if (Array.isArray(game?.gallery)) {
      game.gallery.forEach((img) => {
        if (img) {
          const fullImg = img.startsWith('http') ? img : `http://localhost:5000/games/covers/${img}`;
          if (!list.includes(fullImg)) list.push(fullImg);
        }
      });
    }
    return list.length > 0 ? list : [coverUrl];
  }, [coverUrl, game]);

  const handleToggleBookmark = async () => {
    if (!isLoggedIn) {
      showErrorAlert(
        'ورود به حساب الزامی است',
        'برای افزودن بازی به لیست نشان‌ها، لطفاً ابتدا وارد حساب کاربری خود شوید.'
      );
      return;
    }

    try {
      const res = await fetch(`${API_URL}/users/bookmarks/${game._id}`, {
        method: 'POST',
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        setIsBookmarked(data.bookmarked);
        showToast('success', data.message || 'وضعیت نشان ذخیره شد');
      } else {
        showErrorAlert('خطا', data.message || 'خطا در نشان‌کردن بازی');
      }
    } catch {
      showErrorAlert('خطا', 'خطای شبکه در ذخیره نشان');
    }
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedLink(true);
      showToast('success', 'لینک صفحه کپی شد.');
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  if (isLoading) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center ${isDark ? 'bg-black text-white' : 'bg-slate-50 text-slate-900'}`} dir="rtl">
        <Loader2 className="w-12 h-12 text-emerald-500 animate-spin mb-4" />
        <p className={`font-bold text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>در حال بارگذاری نقد تخصصی و مشخصات بازی...</p>
      </div>
    );
  }

  // اگر وضعیت انتشار بازی روی «به‌زودی» باشد، اجازه ورود داده نمی‌شود
  if (game?.status === 'coming-soon') {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden ${isDark ? 'bg-black text-white' : 'bg-slate-50 text-slate-900'}`} dir="rtl">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className={`backdrop-blur-xl border rounded-3xl p-8 sm:p-12 text-center max-w-lg w-full relative z-10 shadow-lg ${
          isDark ? 'bg-slate-900/60 border-yellow-500/30' : 'bg-white/95 border-amber-200 shadow-sm'
        }`}>
          <div className="w-20 h-20 rounded-3xl bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-500 mx-auto mb-6 shadow-[0_0_20px_rgba(234,179,8,0.2)] animate-pulse">
            <Calendar className="w-10 h-10" />
          </div>
          <span className="px-3.5 py-1 bg-yellow-500/10 border border-yellow-500/30 text-amber-600 dark:text-yellow-400 rounded-full text-xs font-black inline-block mb-3">
            وضعیت: به‌زودی (Coming Soon)
          </span>
          <h1 className={`text-2xl sm:text-3xl font-black mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {game.title}
          </h1>
          <p className={`text-xs sm:text-sm leading-relaxed mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            این بازی در حال حاضر در مرحله آماده‌سازی و انتشار قرار دارد و صفحه نقد و بررسی تخصصی آن پس از انتشار رسمی فعال خواهد شد.
          </p>
          <Link
            href="/games"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-black font-black rounded-xl text-xs sm:text-sm transition-all shadow-[0_0_25px_rgba(74,222,128,0.25)] hover:scale-[1.02]"
          >
            <span>بازگشت به لیست بازی‌ها</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const criticScore = Number(game.ratingAverage) || 8.5;
  const siteScore = Number(game.siteScore) || (criticScore >= 9 ? 9.5 : criticScore + 0.3 > 10 ? 10 : Number((criticScore + 0.3).toFixed(1)));
  const metaScore = Number(game.metaScore) || Math.round(criticScore * 10);
  const breakdown = game.scoreBreakdown || { graphics: 8.5, gameplay: 8.5, story: 8.5, soundtrack: 8.5 };
  const genres = Array.isArray(game.genres) ? game.genres : [game.genres || 'عمومی'];
  const platforms = Array.isArray(game.platforms) ? game.platforms : [game.platforms || 'PC'];

  return (
    <div className={`min-h-screen bg-transparent selection:bg-green-500 selection:text-black overflow-x-hidden relative ${isDark ? 'text-slate-100' : 'text-slate-800'}`} dir="rtl">
      {/* پترن گرید مشبک پس‌زمینه */}
      <div className="fixed inset-0 bg-cyber-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-50 pointer-events-none z-0"></div>

      {/* بک‌دراپ سینمایی پس‌زمینه */}
      <div className="absolute top-0 left-0 right-0 h-[450px] sm:h-[600px] overflow-hidden pointer-events-none z-0">
        <img
          src={allScreenshots[activeIndex] || coverUrl}
          alt="Backdrop"
          className="w-full h-full object-cover blur-2xl opacity-25 scale-110 transition-all duration-700"
        />
        <div className={`absolute inset-0 bg-gradient-to-b ${isDark ? 'from-slate-950/40 via-slate-950/80 to-transparent' : 'from-slate-100/40 via-slate-50/90 to-transparent'}`}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-20">
        {/* مسیر ناوبری (Breadcrumb) */}
        <div className={`flex items-center gap-2 text-xs sm:text-sm mb-6 sm:mb-8 overflow-x-auto whitespace-nowrap pb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          <Link href="/" className="hover:text-emerald-500 transition-colors flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>صفحه اصلی</span>
          </Link>
          <span>/</span>
          <Link href="/games" className="hover:text-emerald-500 transition-colors">
            آرشیو بازی‌ها
          </Link>
          <span>/</span>
          <span className={`font-bold truncate max-w-[200px] sm:max-w-none ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>{game.title}</span>
        </div>

        {/* هدر اصلی بازی (عنوان، ژانرها، دکمه‌های اقدام) */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8 pb-6 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
          <div className="space-y-2 sm:space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {genres.map((g, gIdx) => (
                <span
                  key={gIdx}
                  className={`px-3 py-1 rounded-full text-xs font-black border ${
                    isDark 
                      ? 'bg-green-500/10 border-green-500/30 text-green-400' 
                      : 'bg-emerald-50 border-emerald-300 text-emerald-700'
                  }`}
                >
                  {g}
                </span>
              ))}
              <div className={`flex items-center gap-1 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                <Calendar className="w-3.5 h-3.5" />
                <span>{game.releaseDate || '۲۰۲۴'}</span>
              </div>
              <span className="text-slate-400">•</span>
              <span className={`text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{game.developer || game.publisher}</span>
            </div>

            <h1 className={`text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {game.title}
            </h1>

            {game.tagline && (
              <p className={`text-xs sm:text-base font-medium max-w-3xl leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {game.tagline}
              </p>
            )}
          </div>

          {/* دکمه‌های اشتراک‌گذاری و بوکمارک */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={handleToggleBookmark}
              className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                isBookmarked
                  ? 'bg-green-500/20 border-green-500/40 text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.3)]'
                  : 'bg-gray-900/60 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
              }`}
              title={isBookmarked ? 'حذف از نشان‌شده‌ها' : 'نشان کردن و افزودن به پنل کاربری'}
            >
              {isBookmarked ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
            </button>

            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-3 bg-gray-900/60 hover:bg-gray-800 border border-gray-800 hover:border-gray-700 text-gray-300 hover:text-white rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer"
            >
              {copiedLink ? <Check className="w-4 h-4 text-green-400" /> : <Share2 className="w-4 h-4" />}
              <span>{copiedLink ? 'لینک کپی شد' : 'اشتراک‌گذاری'}</span>
            </button>
          </div>
        </div>

        {/* گالری اسکرین‌شات‌ها با Swiper Loop و باکس نمرات */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-10 sm:mb-14">
          {/* سمت راست: اسلایدر لوپ بزرگ و تامبنیل‌ها با Swiper (۷ ستون) */}
          <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-4">
            <div className={`relative aspect-[16/9] rounded-2xl sm:rounded-3xl overflow-hidden border shadow-lg group ${
              isDark ? 'border-slate-800 bg-slate-950 shadow-[0_0_40px_rgba(0,0,0,0.8)]' : 'border-slate-200 bg-slate-100 shadow-md'
            }`}>
              <Swiper
                onSwiper={setMainSwiper}
                modules={[Navigation, Pagination, Autoplay]}
                loop={allScreenshots.length > 1}
                spaceBetween={0}
                slidesPerView={1}
                autoplay={{
                  delay: 4500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                pagination={{
                  clickable: true,
                  bulletActiveClass: '!bg-green-500 !w-6 !rounded-full',
                }}
                onSlideChange={(swiper) => {
                  setActiveIndex(swiper.realIndex);
                }}
                className="w-full h-full"
              >
                {allScreenshots.map((img, idx) => (
                  <SwiperSlide key={idx} className="w-full h-full">
                    <img
                      src={img}
                      alt={`${game.title} - تصویر ${idx + 1}`}
                      className="w-full h-full object-cover select-none"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* دکمه‌های ناوبری نئونی Swiper لوپ */}
              {allScreenshots.length > 1 && (
                <>
                  <button
                    onClick={() => mainSwiper?.slidePrev()}
                    aria-label="تصویر قبلی"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-black/70 hover:bg-green-500 hover:text-black backdrop-blur-md p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border border-white/10 text-white transition-all cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.8)] active:scale-95"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  <button
                    onClick={() => mainSwiper?.slideNext()}
                    aria-label="تصویر بعدی"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-black/70 hover:bg-green-500 hover:text-black backdrop-blur-md p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border border-white/10 text-white transition-all cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.8)] active:scale-95"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>

                  {/* نشانگر شماره اسلاید فعال */}
                  <div className="absolute bottom-3 left-3 z-20 bg-black/75 backdrop-blur-md border border-white/10 px-3 py-1 rounded-lg text-[10px] sm:text-xs font-mono text-green-400">
                    {activeIndex + 1} / {allScreenshots.length}
                  </div>
                </>
              )}
            </div>

            {/* تامبنیل‌های متصل به اسلایدر Swiper */}
            {allScreenshots.length > 1 && (
              <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 scrollbar-none">
                {allScreenshots.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (mainSwiper) {
                        mainSwiper.slideToLoop(idx);
                      }
                      setActiveIndex(idx);
                    }}
                    className={`relative shrink-0 w-16 h-11 sm:w-24 sm:h-16 rounded-lg sm:rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      activeIndex === idx
                        ? 'border-emerald-500 shadow-[0_0_15px_rgba(74,222,128,0.4)] scale-105 opacity-100'
                        : isDark ? 'border-slate-800 opacity-60 hover:opacity-100' : 'border-slate-300 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`تصویر ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* سمت چپ: کارت نمرات سه‌گانه و مشخصات (۵ ستون) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 sm:gap-6">
            {/* باکس ۳ نمره اصلی (گیم‌هاب، منتقدین، متاکریتیک) */}
            <div className={`border rounded-2xl sm:rounded-3xl p-4 sm:p-6 backdrop-blur-md transition-colors ${
              isDark ? 'bg-slate-950/70 border-slate-800/80' : 'bg-white/95 border-slate-200 shadow-sm'
            }`}>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mb-5">
                {/* ۱. نمره اختصاصی سایت ما (گیم‌هاب) */}
                <div className={`p-3 rounded-2xl border text-center flex flex-col justify-between ${
                  isDark 
                    ? 'border-green-500/40 bg-gradient-to-b from-green-500/20 to-green-500/5 shadow-[0_0_20px_rgba(74,222,128,0.15)]' 
                    : 'border-emerald-300 bg-emerald-50/80 shadow-xs'
                }`}>
                  <div className="text-[10px] sm:text-xs font-black text-emerald-600 dark:text-green-400 mb-1 flex items-center justify-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>نمره گیم‌هاب</span>
                  </div>
                  <div className={`text-2xl sm:text-3xl font-black my-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>{siteScore}</div>
                  <div className="text-[9px] sm:text-[10px] text-emerald-600 dark:text-green-400 font-mono">از ۱۰ نمره</div>
                </div>

                {/* ۲. نمره منتقدین (نمره کلی) */}
                <div className={`p-3 rounded-2xl border text-center flex flex-col justify-between ${
                  isDark 
                    ? 'border-yellow-500/30 bg-gradient-to-b from-yellow-500/15 to-yellow-500/5' 
                    : 'border-amber-300 bg-amber-50/80 shadow-xs'
                }`}>
                  <div className="text-[10px] sm:text-xs font-black text-amber-600 dark:text-yellow-400 mb-1 flex items-center justify-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    <span>نمره منتقدین</span>
                  </div>
                  <div className={`text-2xl sm:text-3xl font-black my-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>{criticScore}</div>
                  <div className="text-[9px] sm:text-[10px] text-amber-600 dark:text-yellow-400 font-mono">از ۱۰ نمره</div>
                </div>

                {/* ۳. نمره متاکریتیک / متارنک */}
                <div className={`p-3 rounded-2xl border text-center flex flex-col justify-between ${
                  isDark 
                    ? 'border-emerald-500/30 bg-gradient-to-b from-emerald-500/15 to-emerald-500/5' 
                    : 'border-blue-300 bg-blue-50/80 shadow-xs'
                }`}>
                  <div className="text-[10px] sm:text-xs font-black text-blue-600 dark:text-emerald-400 mb-1 flex items-center justify-center gap-1">
                    <Award className="w-3 h-3" />
                    <span>نمره متا</span>
                  </div>
                  <div className={`text-2xl sm:text-3xl font-black my-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>{metaScore}</div>
                  <div className="text-[9px] sm:text-[10px] text-blue-600 dark:text-emerald-400 font-mono">از ۱۰۰ (Meta)</div>
                </div>
              </div>

              {/* تفکیک نمرات ۴ گانه (گرافیک، گیم‌پلی، داستان، صداگذاری) */}
              <div className={`space-y-3 pt-4 border-t ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                <div className="text-xs font-black flex items-center justify-between">
                  <span className={isDark ? 'text-slate-300' : 'text-slate-800'}>تفکیک نمرات تخصصی ۴ گانه:</span>
                  <span className="text-[10px] text-emerald-600 dark:text-green-400 font-mono">تیم تحریریه گیم‌هاب</span>
                </div>

                {/* ۱. گرافیک */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>گرافیک و جلوه‌های بصری</span>
                    <span className="font-bold text-emerald-600 dark:text-green-400 font-mono">{breakdown.graphics || 8.5} / ۱۰</span>
                  </div>
                  <div className={`w-full rounded-full h-1.5 overflow-hidden ${isDark ? 'bg-slate-900' : 'bg-slate-200'}`}>
                    <div
                      className="bg-emerald-500 h-full rounded-full"
                      style={{ width: `${(breakdown.graphics || 8.5) * 10}%` }}
                    ></div>
                  </div>
                </div>

                {/* ۲. گیم‌پلی */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>گیم‌پلی و مکانیک‌ها</span>
                    <span className="font-bold text-emerald-600 dark:text-green-400 font-mono">{breakdown.gameplay || 8.5} / ۱۰</span>
                  </div>
                  <div className={`w-full rounded-full h-1.5 overflow-hidden ${isDark ? 'bg-slate-900' : 'bg-slate-200'}`}>
                    <div
                      className="bg-emerald-500 h-full rounded-full"
                      style={{ width: `${(breakdown.gameplay || 8.5) * 10}%` }}
                    ></div>
                  </div>
                </div>

                {/* ۳. داستان */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>داستان و روایت</span>
                    <span className="font-bold text-emerald-600 dark:text-green-400 font-mono">{breakdown.story || 8.5} / ۱۰</span>
                  </div>
                  <div className={`w-full rounded-full h-1.5 overflow-hidden ${isDark ? 'bg-slate-900' : 'bg-slate-200'}`}>
                    <div
                      className="bg-emerald-500 h-full rounded-full"
                      style={{ width: `${(breakdown.story || 8.5) * 10}%` }}
                    ></div>
                  </div>
                </div>

                {/* ۴. صداگذاری و موسیقی */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>صداگذاری و موسیقی متن</span>
                    <span className="font-bold text-emerald-600 dark:text-green-400 font-mono">{breakdown.soundtrack || 8.5} / ۱۰</span>
                  </div>
                  <div className={`w-full rounded-full h-1.5 overflow-hidden ${isDark ? 'bg-slate-900' : 'bg-slate-200'}`}>
                    <div
                      className="bg-emerald-500 h-full rounded-full"
                      style={{ width: `${(breakdown.soundtrack || 8.5) * 10}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* کارت مشخصات فنی */}
            <div className={`border rounded-2xl sm:rounded-3xl p-4 sm:p-5 space-y-2.5 text-xs transition-colors ${
              isDark ? 'bg-slate-950/50 border-slate-800' : 'bg-white/95 border-slate-200 shadow-sm'
            }`}>
              <div className={`flex items-center justify-between py-1 border-b ${isDark ? 'border-slate-900' : 'border-slate-100'}`}>
                <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>توسعه‌دهنده:</span>
                <span className={`font-bold truncate max-w-[60%] text-left ${isDark ? 'text-white' : 'text-slate-900'}`}>{game.developer || '-'}</span>
              </div>
              <div className={`flex items-center justify-between py-1 border-b ${isDark ? 'border-slate-900' : 'border-slate-100'}`}>
                <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>ناشر:</span>
                <span className={`font-bold truncate max-w-[60%] text-left ${isDark ? 'text-white' : 'text-slate-900'}`}>{game.publisher || '-'}</span>
              </div>
              {game.engine && (
                <div className={`flex items-center justify-between py-1 border-b ${isDark ? 'border-slate-900' : 'border-slate-100'}`}>
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>موتور بازی‌سازی:</span>
                  <span className="font-bold text-emerald-600 dark:text-green-400 font-mono">{game.engine}</span>
                </div>
              )}
              <div className="flex items-start justify-between py-1">
                <span className={`mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>پلتفرم‌ها:</span>
                <div className="flex flex-wrap gap-1 justify-end max-w-[70%]">
                  {platforms.map((p) => (
                    <span
                      key={p}
                      className={`px-1.5 py-0.5 rounded text-[10px] sm:text-[11px] font-bold border ${
                        isDark ? 'bg-slate-900 text-slate-300 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* تب‌های محتوایی نقد، سیستم، نظرات و تریلر */}
        <div className="mb-6 sm:mb-10">
          <div className={`flex items-center gap-2 sm:gap-4 border-b pb-1 overflow-x-auto scrollbar-none whitespace-nowrap ${
            isDark ? 'border-slate-800' : 'border-slate-200'
          }`}>
            <button
              onClick={() => setActiveTab('review')}
              className={`flex items-center gap-1.5 px-4 sm:px-6 py-2.5 sm:py-3 font-black text-xs sm:text-base transition-all relative cursor-pointer shrink-0 ${
                activeTab === 'review' ? (isDark ? 'text-emerald-400' : 'text-emerald-600') : (isDark ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-700')
              }`}
            >
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              نقد و بررسی کامل
              {activeTab === 'review' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 shadow-[0_0_12px_rgba(74,222,128,0.9)]"></div>
              )}
            </button>

            <button
              onClick={() => setActiveTab('system')}
              className={`flex items-center gap-1.5 px-4 sm:px-6 py-2.5 sm:py-3 font-black text-xs sm:text-base transition-all relative cursor-pointer shrink-0 ${
                activeTab === 'system' ? (isDark ? 'text-emerald-400' : 'text-emerald-600') : (isDark ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-700')
              }`}
            >
              <Cpu className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              سیستم مورد نیاز
              {activeTab === 'system' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 shadow-[0_0_12px_rgba(74,222,128,0.9)]"></div>
              )}
            </button>

            {game.trailer && (
              <button
                onClick={() => setActiveTab('trailer')}
                className={`flex items-center gap-1.5 px-4 sm:px-6 py-2.5 sm:py-3 font-black text-xs sm:text-base transition-all relative cursor-pointer shrink-0 ${
                  activeTab === 'trailer' ? (isDark ? 'text-emerald-400' : 'text-emerald-600') : (isDark ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-700')
                }`}
              >
                <Film className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                تریلر و ویدیو
                {activeTab === 'trailer' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 shadow-[0_0_12px_rgba(74,222,128,0.9)]"></div>
                )}
              </button>
            )}

            <button
              onClick={() => setActiveTab('comments')}
              className={`flex items-center gap-1.5 px-4 sm:px-6 py-2.5 sm:py-3 font-black text-xs sm:text-base transition-all relative cursor-pointer shrink-0 ${
                activeTab === 'comments' ? (isDark ? 'text-emerald-400' : 'text-emerald-600') : (isDark ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-700')
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              نظرات کاربران ({reviewsList.length})
              {activeTab === 'comments' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 shadow-[0_0_12px_rgba(74,222,128,0.9)]"></div>
              )}
            </button>
          </div>
        </div>

        {/* محتوای تب ۱: نقد و بررسی تخصصی */}
        {activeTab === 'review' && (
          <div className="space-y-8 sm:space-y-10 animate-fade-in">
            {/* مقدمه و داستان */}
            {game.shortDescription && (
              <div className={`border rounded-2xl sm:rounded-3xl p-5 sm:p-8 transition-colors ${
                isDark ? 'bg-slate-900/30 border-slate-800' : 'bg-white/95 border-slate-200 shadow-sm'
              }`}>
                <h3 className={`text-base sm:text-xl font-black mb-3 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
                  خلاصه داستان و مقدمه
                </h3>
                <p className={`text-xs sm:text-base leading-relaxed sm:leading-loose ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {game.shortDescription}
                </p>
              </div>
            )}

            {/* متن اصلی نقد */}
            <div className={`border rounded-2xl sm:rounded-3xl p-5 sm:p-8 transition-colors ${
              isDark ? 'bg-slate-900/30 border-slate-800' : 'bg-white/95 border-slate-200 shadow-sm'
            }`}>
              <h3 className={`text-base sm:text-xl font-black mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
                تحلیل و نقد تخصصی گیم‌هاب
              </h3>
              <div className={`text-xs sm:text-base leading-relaxed sm:leading-loose whitespace-pre-line space-y-4 ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}>
                {game.description}
              </div>
            </div>

            {/* نقاط قوت و ضعف */}
            {(game.pros?.length > 0 || game.cons?.length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {/* نقاط قوت */}
                {game.pros?.length > 0 && (
                  <div className={`border rounded-2xl sm:rounded-3xl p-5 sm:p-6 ${
                    isDark ? 'bg-green-500/5 border-green-500/20' : 'bg-emerald-50/70 border-emerald-200'
                  }`}>
                    <h4 className="text-sm sm:text-base font-black text-emerald-600 dark:text-green-400 flex items-center gap-2 mb-4">
                      <ThumbsUp className="w-4 h-4 sm:w-5 sm:h-5" />
                      نقاط قوت بازی
                    </h4>
                    <ul className="space-y-2.5 sm:space-y-3">
                      {game.pros.map((item, idx) => (
                        <li key={idx} className={`flex items-start gap-2.5 text-xs sm:text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* نقاط ضعف */}
                {game.cons?.length > 0 && (
                  <div className={`border rounded-2xl sm:rounded-3xl p-5 sm:p-6 ${
                    isDark ? 'bg-rose-500/5 border-rose-500/20' : 'bg-rose-50/70 border-rose-200'
                  }`}>
                    <h4 className="text-sm sm:text-base font-black text-rose-600 dark:text-rose-400 flex items-center gap-2 mb-4">
                      <ThumbsDown className="w-4 h-4 sm:w-5 sm:h-5" />
                      نقاط ضعف بازی
                    </h4>
                    <ul className="space-y-2.5 sm:space-y-3">
                      {game.cons.map((item, idx) => (
                        <li key={idx} className={`flex items-start gap-2.5 text-xs sm:text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* جمع‌بندی و نتیجه‌گیری نهایی */}
            {game.verdict && (
              <div className={`border rounded-2xl sm:rounded-3xl p-5 sm:p-8 relative overflow-hidden transition-colors ${
                isDark 
                  ? 'bg-gradient-to-r from-green-500/10 via-slate-900/60 to-emerald-500/10 border-green-500/30' 
                  : 'bg-gradient-to-r from-emerald-50 via-white to-green-50 border-emerald-200 shadow-sm'
              }`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-2xl pointer-events-none"></div>
                <h3 className="text-base sm:text-xl font-black text-emerald-600 dark:text-green-400 mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                  حکم و نتیجه نهایی گیم‌هاب (Final Verdict)
                </h3>
                <p className={`text-xs sm:text-base leading-relaxed sm:leading-loose font-medium ${
                  isDark ? 'text-slate-200' : 'text-slate-800'
                }`}>
                  {game.verdict}
                </p>
              </div>
            )}
          </div>
        )}

        {/* محتوای تب ۲: سیستم مورد نیاز */}
        {activeTab === 'system' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
            {/* حداقل سیستم */}
            <div className={`border rounded-3xl p-6 sm:p-8 transition-colors ${
              isDark ? 'bg-slate-900/40 border-yellow-500/20' : 'bg-white/95 border-slate-200 shadow-sm'
            }`}>
              <div className={`flex items-center justify-between mb-6 pb-4 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                <h3 className="text-base sm:text-lg font-black text-amber-600 dark:text-yellow-400 flex items-center gap-2">
                  <Cpu className="w-5 h-5" />
                  حداقل سیستم مورد نیاز
                </h3>
                <span className="text-xs text-amber-600 dark:text-yellow-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20 font-bold">
                  Minimum Specs
                </span>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className={`flex items-center justify-between py-2 border-b ${isDark ? 'border-slate-800/60' : 'border-slate-100'}`}>
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>سیستم‌عامل:</span>
                  <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{game.systemRequirements?.minimum?.os || 'Windows 10 64-bit'}</span>
                </div>
                <div className={`flex items-center justify-between py-2 border-b ${isDark ? 'border-slate-800/60' : 'border-slate-100'}`}>
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>پردازنده (CPU):</span>
                  <span className={`font-bold text-left ${isDark ? 'text-white' : 'text-slate-900'}`}>{game.systemRequirements?.minimum?.cpu || 'Core i5-8400 / Ryzen 5 2600'}</span>
                </div>
                <div className={`flex items-center justify-between py-2 border-b ${isDark ? 'border-slate-800/60' : 'border-slate-100'}`}>
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>حافظه رم (RAM):</span>
                  <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {formatRam(game.systemRequirements?.minimum?.ram || '8 GB')}
                  </span>
                </div>
                <div className={`flex items-center justify-between py-2 border-b ${isDark ? 'border-slate-800/60' : 'border-slate-100'}`}>
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>کارت گرافیک (GPU):</span>
                  <span className={`font-bold text-left ${isDark ? 'text-white' : 'text-slate-900'}`}>{game.systemRequirements?.minimum?.gpu || 'GTX 1060 6GB / RX 580'}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>فضای ذخیره‌سازی:</span>
                  <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{game.systemRequirements?.minimum?.storage || '50 GB SSD'}</span>
                </div>
              </div>
            </div>

            {/* سیستم پیشنهادی */}
            <div className={`border rounded-3xl p-6 sm:p-8 transition-colors ${
              isDark ? 'bg-slate-900/40 border-green-500/20' : 'bg-white/95 border-slate-200 shadow-sm'
            }`}>
              <div className={`flex items-center justify-between mb-6 pb-4 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                <h3 className="text-base sm:text-lg font-black text-emerald-600 dark:text-green-400 flex items-center gap-2">
                  <Cpu className="w-5 h-5" />
                  سیستم پیشنهادی
                </h3>
                <span className="text-xs text-emerald-600 dark:text-green-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20 font-bold">
                  Recommended Specs
                </span>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className={`flex items-center justify-between py-2 border-b ${isDark ? 'border-slate-800/60' : 'border-slate-100'}`}>
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>سیستم‌عامل:</span>
                  <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{game.systemRequirements?.recommended?.os || 'Windows 11 64-bit'}</span>
                </div>
                <div className={`flex items-center justify-between py-2 border-b ${isDark ? 'border-slate-800/60' : 'border-slate-100'}`}>
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>پردازنده (CPU):</span>
                  <span className={`font-bold text-left ${isDark ? 'text-white' : 'text-slate-900'}`}>{game.systemRequirements?.recommended?.cpu || 'Core i7-12700 / Ryzen 7 7800X3D'}</span>
                </div>
                <div className={`flex items-center justify-between py-2 border-b ${isDark ? 'border-slate-800/60' : 'border-slate-100'}`}>
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>حافظه رم (RAM):</span>
                  <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {formatRam(game.systemRequirements?.recommended?.ram || '16 GB')}
                  </span>
                </div>
                <div className={`flex items-center justify-between py-2 border-b ${isDark ? 'border-slate-800/60' : 'border-slate-100'}`}>
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>کارت گرافیک (GPU):</span>
                  <span className={`font-bold text-left ${isDark ? 'text-white' : 'text-slate-900'}`}>{game.systemRequirements?.recommended?.gpu || 'RTX 3070 8GB / RX 6800 XT'}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>فضای ذخیره‌سازی:</span>
                  <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{game.systemRequirements?.recommended?.storage || '70 GB NVMe SSD'}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* محتوای تب ۳: تریلر و ویدیو */}
        {activeTab === 'trailer' && game.trailer && (
          <div className={`border rounded-3xl p-6 sm:p-8 animate-fade-in ${
            isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white/95 border-slate-200 shadow-sm'
          }`}>
            <h3 className={`text-base sm:text-xl font-black mb-6 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Film className="w-5 h-5 text-emerald-500" />
              تریلر و ویدیو گیم‌پلی رسمی
            </h3>

            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-[0_0_30px_rgba(0,0,0,0.8)]">
              {game.trailer.includes('aparat.com') || game.trailer.includes('youtube.com') || game.trailer.includes('youtu.be') ? (
                <iframe
                  src={game.trailer.replace('watch?v=', 'embed/')}
                  title="Game Trailer"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <video src={game.trailer} controls className="w-full h-full object-contain"></video>
              )}
            </div>
          </div>
        )}

        {/* محتوای تب ۴: نظرات کاربران */}
        {activeTab === 'comments' && (
          <div className="space-y-8 animate-fade-in">
            {/* باکس قوانین ثبت دیدگاه و تایید ادمین */}
            <div className={`backdrop-blur-xl border rounded-3xl p-6 sm:p-7 transition-colors ${
              isDark 
                ? 'bg-gradient-to-r from-green-500/10 via-slate-900/40 to-emerald-500/10 border-green-500/20' 
                : 'bg-emerald-50/80 border-emerald-200'
            }`}>
              <div className="flex items-center gap-2.5 text-emerald-600 dark:text-green-400 font-black text-sm sm:text-base mb-3">
                <ShieldCheck className="w-5 h-5" />
                <span>قوانین و ضوابط ثبت دیدگاه در گیم‌هاب</span>
              </div>
              <ul className={`space-y-2 text-xs sm:text-sm leading-relaxed list-disc list-inside ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                <li>
                  <strong className={isDark ? 'text-white' : 'text-slate-900'}>بررسی توسط ادمین:</strong> تمام دیدگاه‌ها پیش از انتشار توسط تیم مدیریت بررسی و تایید می‌شوند.
                </li>
                <li>
                  <strong className={isDark ? 'text-white' : 'text-slate-900'}>اسپویل داستانی:</strong> لطفاً از لو دادن بخش‌های حساس و پایان داستان بازی بدون هشدار خودداری کنید.
                </li>
                <li>
                  <strong className={isDark ? 'text-white' : 'text-slate-900'}>احترام و ادب:</strong> هرگونه توهین، بحث‌های نامرتبط یا تبلیغات تایید نخواهند شد.
                </li>
                <li>
                  <strong className={isDark ? 'text-white' : 'text-slate-900'}>تجربه شخصی:</strong> امتیاز و نقد خود را بر اساس تجربه واقعی از اجرای بازی و گرافیک آن ثبت نمایید.
                </li>
              </ul>
            </div>

            {/* فرم ثبت نظر / پاسخ */}
            <div id="comment-form-section" className={`border rounded-3xl p-6 sm:p-8 transition-colors ${
              isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white/95 border-slate-200 shadow-sm'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <h3 className={`text-base sm:text-lg font-black flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  <MessageSquare className="w-5 h-5 text-emerald-500" />
                  {replyToComment ? (
                    <span>ارسال پاسخ به دیدگاه <strong className="text-emerald-600 dark:text-green-400">{replyToComment.user?.name || replyToComment.creator?.name || 'کاربر'}</strong></span>
                  ) : (
                    <span>ثبت نظر و امتیاز شما به این بازی</span>
                  )}
                </h3>
                <span className="text-[11px] px-2.5 py-0.5 bg-amber-500/10 text-amber-600 dark:text-yellow-400 border border-amber-500/20 rounded-lg font-bold">
                  نیازمند تایید مدیر
                </span>
              </div>

              {/* باکس وضعیت پاسخ دادن */}
              {replyToComment && (
                <div className={`flex items-center justify-between p-3 rounded-2xl mb-4 text-xs border ${
                  isDark ? 'bg-green-500/10 border-green-500/30 text-slate-300' : 'bg-emerald-50 border-emerald-200 text-slate-700'
                }`}>
                  <div className="flex items-center gap-2">
                    <CornerDownLeft className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>در حال پاسخ به: <strong>{replyToComment.user?.name || replyToComment.creator?.name || 'کاربر'}</strong></span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCancelReply}
                    className="text-rose-500 hover:text-rose-600 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>لغو پاسخ</span>
                  </button>
                </div>
              )}

              <p className={`text-xs mb-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                تجربه شخصی خود را با سایر بازیکنان به اشتراک بگذارید. نظر شما پس از تایید ادمین نمایش داده می‌شود.
              </p>

              <form onSubmit={handleAddReview} className="space-y-4">
                {!replyToComment && (
                  <div>
                    <label className={`block text-xs font-bold mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>امتیاز شما به بازی (از ۱۰):</label>
                    <div className="flex items-center gap-1 sm:gap-2">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setUserRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className={`p-1 transition-all cursor-pointer ${
                            star <= (hoverRating || userRating) ? 'text-amber-500 scale-110' : (isDark ? 'text-slate-700' : 'text-slate-300')
                          }`}
                        >
                          <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-amber-500 font-mono mr-2">
                        {hoverRating || userRating} / ۱۰
                      </span>
                    </div>
                  </div>
                )}

                <div>
                  <textarea
                    rows={4}
                    required
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder={
                      replyToComment
                        ? 'پاسخ خود را بنویسید...'
                        : 'نظرتان درباره داستان، گیم‌پلی، گرافیک و نقاط مثبت/منفی بازی بنویسید...'
                    }
                    className={`w-full p-4 rounded-2xl border text-xs sm:text-sm focus:border-emerald-500 focus:outline-none resize-none ${
                      isDark ? 'bg-slate-950 text-white border-slate-800 placeholder-slate-500' : 'bg-slate-50 text-slate-900 border-slate-200 placeholder-slate-400'
                    }`}
                  ></textarea>
                </div>

                {/* دکمه / تاگل حاوی اسپویل */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isSpoiler}
                      onChange={(e) => setIsSpoiler(e.target.checked)}
                      className="hidden"
                    />
                    <div
                      className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-all ${
                        isSpoiler
                          ? 'bg-rose-500 border-rose-400 text-white shadow-[0_0_10px_rgba(239,68,68,0.4)]'
                          : isDark ? 'border-slate-700 bg-slate-950' : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSpoiler && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold">
                      <AlertTriangle className={`w-4 h-4 ${isSpoiler ? 'text-rose-500' : (isDark ? 'text-slate-500' : 'text-slate-400')}`} />
                      <span className={isSpoiler ? 'text-rose-500' : (isDark ? 'text-slate-400' : 'text-slate-600')}>
                        این دیدگاه حاوی اسپویل داستانی است (پنهان‌سازی متن برای دیگران)
                      </span>
                    </div>
                  </label>

                  <div className="flex items-center gap-2 justify-end">
                    {replyToComment && (
                      <button
                        type="button"
                        onClick={handleCancelReply}
                        className={`px-4 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                          isDark ? 'bg-slate-900 hover:bg-slate-800 text-slate-400 border-slate-800' : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-200'
                        }`}
                      >
                        لغو
                      </button>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmittingComment}
                      className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-black font-black rounded-xl text-xs sm:text-sm transition-all cursor-pointer shadow-[0_0_20px_rgba(74,222,128,0.2)] disabled:opacity-60"
                    >
                      {isSubmittingComment ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>در حال ارسال...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>{replyToComment ? 'ارسال پاسخ' : 'ارسال جهت بررسی و انتشار'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* لیست نظرات ثبت شده با قابلیت پاسخ‌های تو در تو نامحدود */}
            <div className="space-y-4">
              <div className={`flex items-center justify-between pb-2 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                <span className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>نظرات و گفتگوهای کاربران</span>
                <span className={`text-xs font-mono font-bold ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{reviewsList.length} دیدگاه اصلی</span>
              </div>

              {reviewsList.map((review, idx) => (
                <CommentItem
                  key={review._id || idx}
                  comment={review}
                  depth={0}
                  onReply={handleStartReply}
                  revealedSpoilers={revealedSpoilers}
                  toggleSpoilerReveal={toggleSpoilerReveal}
                  isDark={isDark}
                />
              ))}

              {reviewsList.length === 0 && (
                <div className={`border rounded-2xl p-8 text-center text-xs ${
                  isDark ? 'bg-slate-900/20 border-slate-800 text-slate-500' : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}>
                  هنوز نظری برای این بازی تایید و منتشر نشده است. شما اولین نفری باشید که نظر خود را ثبت می‌کنید!
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

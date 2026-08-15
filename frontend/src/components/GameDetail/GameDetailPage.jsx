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
function CommentItem({ comment, depth = 0, onReply, revealedSpoilers, toggleSpoilerReveal }) {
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
          ? 'mr-2 sm:mr-6 mt-3.5 pr-3 sm:pr-4 border-r-2 border-r-green-500/30'
          : 'bg-gray-900/30 border border-gray-800/80 rounded-2xl p-4 sm:p-6'
      }`}
    >
      <div className={isNested ? 'bg-gray-950/70 border border-gray-800/80 rounded-2xl p-3.5 sm:p-4.5 space-y-3' : 'space-y-3'}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div
              className={`rounded-xl flex items-center justify-center font-bold shrink-0 ${
                isNested
                  ? 'w-8 h-8 bg-gray-900 border border-gray-800 text-xs'
                  : 'w-10 h-10 bg-green-500/10 border border-green-500/30 text-green-400 text-base'
              }`}
            >
              {avatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-xs sm:text-sm block">
                  {authorName}
                </span>
                {isCommentSpoiler && (
                  <span className="px-2 py-0.5 bg-red-500/15 text-red-400 border border-red-500/30 rounded-md text-[10px] font-bold flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    حاوی اسپویل
                  </span>
                )}
                {isNested && (
                  <span className="text-[10px] text-green-400/80 font-mono hidden sm:inline-block">
                    [پاسخ]
                  </span>
                )}
              </div>
              <span className="text-[11px] text-gray-500">
                {comment.createdAt ? new Date(comment.createdAt).toLocaleDateString('fa-IR') : 'به‌تازگی'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!comment.isAnswer && comment.score && (
              <div className="px-2.5 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded-lg text-xs font-black font-mono">
                ★ {comment.score} / ۱۰
              </div>
            )}
            <button
              type="button"
              onClick={() => onReply(comment)}
              className="px-2.5 py-1 bg-gray-900 hover:bg-green-500/20 text-gray-400 hover:text-green-400 border border-gray-800 hover:border-green-500/40 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
              title="پاسخ دادن به این دیدگاه"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">پاسخ</span>
            </button>
          </div>
        </div>

        {/* محتوای نظر با قابلیت اسپویل */}
        {isCommentSpoiler && !isRevealed ? (
          <div className="p-3.5 sm:p-4 bg-red-500/5 border border-red-500/20 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-red-400 text-xs">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>این دیدگاه حاوی اطلاعات حساس و اسپویل داستان بازی است!</span>
            </div>
            <button
              type="button"
              onClick={() => toggleSpoilerReveal(comment._id)}
              className="px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0 self-start sm:self-auto"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>نمایش متن اسپویل</span>
            </button>
          </div>
        ) : (
          <div className="relative">
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
              {comment.body || comment.text}
            </p>
            {isCommentSpoiler && isRevealed && (
              <div className="mt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => toggleSpoilerReveal(comment._id)}
                  className="text-[11px] text-gray-500 hover:text-red-400 flex items-center gap-1 cursor-pointer"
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

  const [game, setGame] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [activeTab, setActiveTab] = useState('review'); // review, system, comments, trailer
  const [activeIndex, setActiveIndex] = useState(0);
  const [mainSwiper, setMainSwiper] = useState(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // فرم ثبت نظر و پاسخ
  const [newComment, setNewComment] = useState('');
  const [userRating, setUserRating] = useState(9);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSpoiler, setIsSpoiler] = useState(false);
  const [replyToComment, setReplyToComment] = useState(null); // { id, userName, text }
  const [revealedSpoilers, setRevealedSpoilers] = useState({}); // { [commentId]: true }
  const [reviewsList, setReviewsList] = useState([]);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/v1';

  // دریافت نظرات تایید شده بازی از اندپوینت نظرات
  const fetchGameComments = useCallback(async (targetGameId) => {
    if (!targetGameId) return;
    try {
      const res = await fetch(`${API_URL}/comments/game/${targetGameId}`);
      if (res.ok) {
        const data = await res.json();
        setReviewsList(Array.isArray(data) ? data : []);
      }
    } catch {
      // ادامه
    }
  }, [API_URL]);

  // دریافت بازی از بک‌اند
  useEffect(() => {
    async function fetchGameDetail() {
      if (!gameId) return;
      setIsLoading(true);
      try {
        const targetId = decodeURIComponent(gameId);
        const res = await fetch(`${API_URL}/catalog/${encodeURIComponent(targetId)}`);
        if (res.ok) {
          const data = await res.json();
          setGame(data);
          if (data._id) {
            fetchGameComments(data._id);
          }
        } else {
          setGame(DEFAULT_FALLBACK_GAME);
        }
      } catch (err) {
        console.error('Error fetching game detail:', err);
        setGame(DEFAULT_FALLBACK_GAME);
      } finally {
        setIsLoading(false);
      }
    }

    fetchGameDetail();
  }, [gameId, API_URL, fetchGameComments]);

  const toggleSpoilerReveal = (commentId) => {
    setRevealedSpoilers((prev) => ({
      ...prev,
      [commentId]: !prev[commentId],
    }));
  };

  const handleStartReply = (comment) => {
    const authorName = comment.user?.name || comment.creator?.name || comment.user?.username || 'کاربر';
    setReplyToComment({
      id: comment._id,
      userName: authorName,
      text: comment.body?.slice(0, 70),
    });
    // اسکرول به فرم کامنت
    const formElement = document.getElementById('comment-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCancelReply = () => {
    setReplyToComment(null);
  };

  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) {
      showErrorAlert('خطای ورودی', 'لطفاً متن نظر خود را وارد کنید.');
      return;
    }

    if (!isLoggedIn) {
      showErrorAlert(
        'ورود به حساب کاربری',
        'برای ثبت نظر و امتیاز به بازی‌ها، ابتدا باید وارد حساب کاربری خود شوید.'
      );
      return;
    }

    if (!game?._id) return;

    setIsSubmittingComment(true);

    try {
      const res = await fetch(`${API_URL}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          body: newComment.trim(),
          gameId: game._id,
          score: userRating,
          isSpoiler: isSpoiler,
          mainCommentId: replyToComment?.id || null,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        showSuccessAlert(
          replyToComment ? 'پاسخ شما ثبت شد' : 'دیدگاه شما ثبت گردید',
          data.message || 'دیدگاه شما با موفقیت ثبت شد و پس از بررسی و تایید تیم مدیریت در سایت منتشر خواهد شد.',
          'بسیار عالی'
        );
        setNewComment('');
        setIsSpoiler(false);
        setReplyToComment(null);
      } else {
        showErrorAlert('خطا در ثبت دیدگاه', data.message || 'خطایی رخ داد.');
      }
    } catch {
      showErrorAlert('خطا', 'خطای شبکه در ارسال دیدگاه.');
    } finally {
      setIsSubmittingComment(false);
    }
  };

  // پردازش کاور و تصاویر
  const coverUrl = useMemo(() => {
    if (!game?.image) return DEFAULT_FALLBACK_GAME.image;
    if (game.image.startsWith('http')) return game.image;
    return `http://localhost:5000/games/covers/${game.image}`;
  }, [game]);

  // گالری اسکرین‌شات‌ها (حداقل شامل کاور و گالری)
  const allScreenshots = useMemo(() => {
    const list = [coverUrl];
    if (Array.isArray(game?.gallery)) {
      game.gallery.forEach((g) => {
        if (g) {
          const url = g.startsWith('http') ? g : `http://localhost:5000/games/covers/${g}`;
          list.push(url);
        }
      });
    }
    return list;
  }, [coverUrl, game]);

  const getScoreColor = (score) => {
    if (score >= 9) return 'text-green-400';
    if (score >= 7.5) return 'text-yellow-400';
    return 'text-orange-400';
  };

  // بررسی وضعیت بوکمارک بودن بازی برای کاربر
  useEffect(() => {
    if (user && Array.isArray(user.bookmarks) && game?._id) {
      const bookmarked = user.bookmarks.some(
        (b) => (b._id || b).toString() === game._id.toString()
      );
      setIsBookmarked(bookmarked);
    }
  }, [user, game]);

  const handleToggleBookmark = async () => {
    if (!isLoggedIn) {
      showErrorAlert(
        'ورود به حساب کاربری',
        'برای نشان‌کردن بازی‌ها و ذخیره در پنل کاربری، ابتدا وارد حساب خود شوید.'
      );
      return;
    }

    if (!game?._id) return;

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
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white" dir="rtl">
        <Loader2 className="w-12 h-12 text-green-400 animate-spin mb-4" />
        <p className="text-gray-400 font-bold text-sm">در حال بارگذاری نقد تخصصی و مشخصات بازی...</p>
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
    <div className="min-h-screen bg-black text-white selection:bg-green-500 selection:text-black overflow-x-hidden" dir="rtl">
      {/* بک‌دراپ سینمایی پس‌زمینه */}
      <div className="absolute top-0 left-0 right-0 h-[450px] sm:h-[600px] overflow-hidden pointer-events-none z-0">
        <img
          src={allScreenshots[activeIndex] || coverUrl}
          alt="Backdrop"
          className="w-full h-full object-cover blur-2xl opacity-25 scale-110 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/80 to-black"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-20">
        {/* مسیر ناوبری (Breadcrumb) */}
        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 mb-6 sm:mb-8 overflow-x-auto whitespace-nowrap pb-2">
          <Link href="/" className="hover:text-green-400 transition-colors flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>صفحه اصلی</span>
          </Link>
          <span>/</span>
          <Link href="/games" className="hover:text-green-400 transition-colors">
            آرشیو بازی‌ها
          </Link>
          <span>/</span>
          <span className="text-gray-200 font-bold truncate max-w-[200px] sm:max-w-none">{game.title}</span>
        </div>

        {/* هدر اصلی بازی (عنوان، ژانرها، دکمه‌های اقدام) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8 pb-6 border-b border-gray-800/80">
          <div className="space-y-2 sm:space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {genres.map((g, gIdx) => (
                <span
                  key={gIdx}
                  className="px-3 py-1 bg-green-500/10 border border-green-500/30 text-green-400 rounded-full text-xs font-black"
                >
                  {g}
                </span>
              ))}
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <Calendar className="w-3.5 h-3.5 text-gray-500" />
                <span>{game.releaseDate || '۲۰۲۴'}</span>
              </div>
              <span className="text-gray-600">•</span>
              <span className="text-xs text-gray-400 font-mono">{game.developer || game.publisher}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              {game.title}
            </h1>

            {game.tagline && (
              <p className="text-gray-400 text-xs sm:text-base font-medium max-w-3xl leading-relaxed">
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
            <div className="relative aspect-[16/9] rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-800/80 bg-gray-950 shadow-[0_0_40px_rgba(0,0,0,0.8)] group">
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
                        ? 'border-green-500 shadow-[0_0_15px_rgba(74,222,128,0.4)] scale-105 opacity-100'
                        : 'border-gray-800 opacity-60 hover:opacity-100'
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
            <div className="bg-gray-950/70 border border-gray-800/80 rounded-2xl sm:rounded-3xl p-4 sm:p-6 backdrop-blur-md">
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mb-5">
                {/* ۱. نمره اختصاصی سایت ما (گیم‌هاب) */}
                <div className="p-3 rounded-2xl border border-green-500/40 bg-gradient-to-b from-green-500/20 to-green-500/5 text-center shadow-[0_0_20px_rgba(74,222,128,0.15)] flex flex-col justify-between">
                  <div className="text-[10px] sm:text-xs font-black text-green-400 mb-1 flex items-center justify-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>نمره گیم‌هاب</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-white my-0.5">{siteScore}</div>
                  <div className="text-[9px] sm:text-[10px] text-green-400 font-mono">از ۱۰ نمره</div>
                </div>

                {/* ۲. نمره منتقدین (نمره کلی) */}
                <div className="p-3 rounded-2xl border border-yellow-500/30 bg-gradient-to-b from-yellow-500/15 to-yellow-500/5 text-center flex flex-col justify-between">
                  <div className="text-[10px] sm:text-xs font-black text-yellow-400 mb-1 flex items-center justify-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    <span>نمره منتقدین</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-white my-0.5">{criticScore}</div>
                  <div className="text-[9px] sm:text-[10px] text-yellow-400 font-mono">از ۱۰ نمره</div>
                </div>

                {/* ۳. نمره متاکریتیک / متارنک */}
                <div className="p-3 rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-emerald-500/15 to-emerald-500/5 text-center flex flex-col justify-between">
                  <div className="text-[10px] sm:text-xs font-black text-emerald-400 mb-1 flex items-center justify-center gap-1">
                    <Award className="w-3 h-3" />
                    <span>نمره متا</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-white my-0.5">{metaScore}</div>
                  <div className="text-[9px] sm:text-[10px] text-emerald-400 font-mono">از ۱۰۰ (Meta)</div>
                </div>
              </div>

              {/* تفکیک نمرات ۴ گانه (گرافیک، گیم‌پلی، داستان، صداگذاری) */}
              <div className="space-y-3 pt-4 border-t border-gray-800/80">
                <div className="text-xs font-black text-gray-300 flex items-center justify-between">
                  <span>تفکیک نمرات تخصصی ۴ گانه:</span>
                  <span className="text-[10px] text-green-400 font-mono">تیم تحریریه گیم‌هاب</span>
                </div>

                {/* ۱. گرافیک */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-400">گرافیک و جلوه‌های بصری</span>
                    <span className="font-bold text-green-400 font-mono">{breakdown.graphics || 8.5} / ۱۰</span>
                  </div>
                  <div className="w-full bg-gray-900 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-green-500 h-full rounded-full"
                      style={{ width: `${(breakdown.graphics || 8.5) * 10}%` }}
                    ></div>
                  </div>
                </div>

                {/* ۲. گیم‌پلی */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-400">گیم‌پلی و مکانیک‌ها</span>
                    <span className="font-bold text-green-400 font-mono">{breakdown.gameplay || 8.5} / ۱۰</span>
                  </div>
                  <div className="w-full bg-gray-900 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-green-500 h-full rounded-full"
                      style={{ width: `${(breakdown.gameplay || 8.5) * 10}%` }}
                    ></div>
                  </div>
                </div>

                {/* ۳. داستان */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-400">داستان و روایت</span>
                    <span className="font-bold text-green-400 font-mono">{breakdown.story || 8.5} / ۱۰</span>
                  </div>
                  <div className="w-full bg-gray-900 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-green-500 h-full rounded-full"
                      style={{ width: `${(breakdown.story || 8.5) * 10}%` }}
                    ></div>
                  </div>
                </div>

                {/* ۴. صداگذاری و موسیقی */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-400">صداگذاری و موسیقی متن</span>
                    <span className="font-bold text-green-400 font-mono">{breakdown.soundtrack || 8.5} / ۱۰</span>
                  </div>
                  <div className="w-full bg-gray-900 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-green-500 h-full rounded-full"
                      style={{ width: `${(breakdown.soundtrack || 8.5) * 10}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* کارت مشخصات فنی */}
            <div className="bg-gray-950/50 border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-5 space-y-2.5 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-gray-900">
                <span className="text-gray-400">توسعه‌دهنده:</span>
                <span className="font-bold text-white truncate max-w-[60%] text-left">{game.developer || '-'}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-gray-900">
                <span className="text-gray-400">ناشر:</span>
                <span className="font-bold text-white truncate max-w-[60%] text-left">{game.publisher || '-'}</span>
              </div>
              {game.engine && (
                <div className="flex items-center justify-between py-1 border-b border-gray-900">
                  <span className="text-gray-400">موتور بازی‌سازی:</span>
                  <span className="font-bold text-green-400 font-mono">{game.engine}</span>
                </div>
              )}
              <div className="flex items-start justify-between py-1">
                <span className="text-gray-400 mt-1">پلتفرم‌ها:</span>
                <div className="flex flex-wrap gap-1 justify-end max-w-[70%]">
                  {platforms.map((p) => (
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

        {/* تب‌های محتوایی نقد، سیستم، نظرات و تریلر */}
        <div className="mb-6 sm:mb-10">
          <div className="flex items-center gap-2 sm:gap-4 border-b border-gray-800 pb-1 overflow-x-auto scrollbar-none whitespace-nowrap">
            <button
              onClick={() => setActiveTab('review')}
              className={`flex items-center gap-1.5 px-4 sm:px-6 py-2.5 sm:py-3 font-black text-xs sm:text-base transition-all relative cursor-pointer shrink-0 ${
                activeTab === 'review' ? 'text-green-400' : 'text-gray-500 hover:text-gray-300'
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
                activeTab === 'system' ? 'text-green-400' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <Cpu className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              سیستم مورد نیاز
              {activeTab === 'system' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.9)]"></div>
              )}
            </button>

            {game.trailer && (
              <button
                onClick={() => setActiveTab('trailer')}
                className={`flex items-center gap-1.5 px-4 sm:px-6 py-2.5 sm:py-3 font-black text-xs sm:text-base transition-all relative cursor-pointer shrink-0 ${
                  activeTab === 'trailer' ? 'text-green-400' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <Film className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                تریلر و ویدیو
                {activeTab === 'trailer' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.9)]"></div>
                )}
              </button>
            )}

            <button
              onClick={() => setActiveTab('comments')}
              className={`flex items-center gap-1.5 px-4 sm:px-6 py-2.5 sm:py-3 font-black text-xs sm:text-base transition-all relative cursor-pointer shrink-0 ${
                activeTab === 'comments' ? 'text-green-400' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              نظرات کاربران ({reviewsList.length})
              {activeTab === 'comments' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.9)]"></div>
              )}
            </button>
          </div>
        </div>

        {/* محتوای تب ۱: نقد و بررسی تخصصی */}
        {activeTab === 'review' && (
          <div className="space-y-8 sm:space-y-10 animate-fade-in">
            {/* مقدمه و داستان */}
            {game.shortDescription && (
              <div className="bg-gray-900/30 border border-gray-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8">
                <h3 className="text-base sm:text-xl font-black text-white mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                  خلاصه داستان و مقدمه
                </h3>
                <p className="text-gray-300 text-xs sm:text-base leading-relaxed sm:leading-loose">
                  {game.shortDescription}
                </p>
              </div>
            )}

            {/* متن اصلی نقد */}
            <div className="bg-gray-900/30 border border-gray-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8">
              <h3 className="text-base sm:text-xl font-black text-white mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                تحلیل و نقد تخصصی گیم‌هاب
              </h3>
              <div className="text-gray-300 text-xs sm:text-base leading-relaxed sm:leading-loose whitespace-pre-line space-y-4">
                {game.description}
              </div>
            </div>

            {/* نقاط قوت و ضعف */}
            {(game.pros?.length > 0 || game.cons?.length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {/* نقاط قوت */}
                {game.pros?.length > 0 && (
                  <div className="bg-green-500/5 border border-green-500/20 rounded-2xl sm:rounded-3xl p-5 sm:p-6">
                    <h4 className="text-sm sm:text-base font-black text-green-400 flex items-center gap-2 mb-4">
                      <ThumbsUp className="w-4 h-4 sm:w-5 sm:h-5" />
                      نقاط قوت بازی
                    </h4>
                    <ul className="space-y-2.5 sm:space-y-3">
                      {game.pros.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                          <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* نقاط ضعف */}
                {game.cons?.length > 0 && (
                  <div className="bg-red-500/5 border border-red-500/20 rounded-2xl sm:rounded-3xl p-5 sm:p-6">
                    <h4 className="text-sm sm:text-base font-black text-red-400 flex items-center gap-2 mb-4">
                      <ThumbsDown className="w-4 h-4 sm:w-5 sm:h-5" />
                      نقاط ضعف بازی
                    </h4>
                    <ul className="space-y-2.5 sm:space-y-3">
                      {game.cons.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                          <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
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
              <div className="bg-gradient-to-r from-green-500/10 via-gray-900/60 to-emerald-500/10 border border-green-500/30 rounded-2xl sm:rounded-3xl p-5 sm:p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-2xl pointer-events-none"></div>
                <h3 className="text-base sm:text-xl font-black text-green-400 mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                  حکم و نتیجه نهایی گیم‌هاب (Final Verdict)
                </h3>
                <p className="text-gray-200 text-xs sm:text-base leading-relaxed sm:leading-loose font-medium">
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
            <div className="bg-gray-900/40 border border-yellow-500/20 rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-800">
                <h3 className="text-base sm:text-lg font-black text-yellow-400 flex items-center gap-2">
                  <Cpu className="w-5 h-5" />
                  حداقل سیستم مورد نیاز
                </h3>
                <span className="text-xs text-yellow-400 bg-yellow-500/10 px-2.5 py-1 rounded-lg border border-yellow-500/20 font-bold">
                  Minimum Specs
                </span>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-center justify-between py-2 border-b border-gray-800/60">
                  <span className="text-gray-400">سیستم‌عامل:</span>
                  <span className="font-bold text-white">{game.systemRequirements?.minimum?.os || 'Windows 10 64-bit'}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-800/60">
                  <span className="text-gray-400">پردازنده (CPU):</span>
                  <span className="font-bold text-white text-left">{game.systemRequirements?.minimum?.cpu || 'Core i5-8400 / Ryzen 5 2600'}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-800/60">
                  <span className="text-gray-400">حافظه رم:</span>
                  <span className="font-bold text-white">{game.systemRequirements?.minimum?.ram || '8 GB RAM'}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-800/60">
                  <span className="text-gray-400">کارت گرافیک (GPU):</span>
                  <span className="font-bold text-white text-left">{game.systemRequirements?.minimum?.gpu || 'GTX 1060 6GB / RX 580'}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-400">فضای ذخیره‌سازی:</span>
                  <span className="font-bold text-white">{game.systemRequirements?.minimum?.storage || '50 GB SSD'}</span>
                </div>
              </div>
            </div>

            {/* سیستم پیشنهادی */}
            <div className="bg-gray-900/40 border border-green-500/20 rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-800">
                <h3 className="text-base sm:text-lg font-black text-green-400 flex items-center gap-2">
                  <Cpu className="w-5 h-5" />
                  سیستم پیشنهادی
                </h3>
                <span className="text-xs text-green-400 bg-green-500/10 px-2.5 py-1 rounded-lg border border-green-500/20 font-bold">
                  Recommended Specs
                </span>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-center justify-between py-2 border-b border-gray-800/60">
                  <span className="text-gray-400">سیستم‌عامل:</span>
                  <span className="font-bold text-white">{game.systemRequirements?.recommended?.os || 'Windows 11 64-bit'}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-800/60">
                  <span className="text-gray-400">پردازنده (CPU):</span>
                  <span className="font-bold text-white text-left">{game.systemRequirements?.recommended?.cpu || 'Core i7-12700 / Ryzen 7 7800X3D'}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-800/60">
                  <span className="text-gray-400">حافظه رم:</span>
                  <span className="font-bold text-white">{game.systemRequirements?.recommended?.ram || '16 GB RAM'}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-800/60">
                  <span className="text-gray-400">کارت گرافیک (GPU):</span>
                  <span className="font-bold text-white text-left">{game.systemRequirements?.recommended?.gpu || 'RTX 3070 8GB / RX 6800 XT'}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-400">فضای ذخیره‌سازی:</span>
                  <span className="font-bold text-white">{game.systemRequirements?.recommended?.storage || '70 GB NVMe SSD'}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* محتوای تب ۳: تریلر و ویدیو */}
        {activeTab === 'trailer' && game.trailer && (
          <div className="bg-gray-900/40 border border-gray-800 rounded-3xl p-6 sm:p-8 animate-fade-in">
            <h3 className="text-base sm:text-xl font-black text-white mb-6 flex items-center gap-2">
              <Film className="w-5 h-5 text-green-400" />
              تریلر و ویدیو گیم‌پلی رسمی
            </h3>

            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-black border border-gray-800 shadow-[0_0_30px_rgba(0,0,0,0.8)]">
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
            <div className="bg-gradient-to-r from-green-500/10 via-gray-900/40 to-emerald-500/10 backdrop-blur-xl border border-green-500/20 rounded-3xl p-6 sm:p-7 shadow-[0_0_40px_rgba(74,222,128,0.06)]">
              <div className="flex items-center gap-2.5 text-green-400 font-black text-sm sm:text-base mb-3">
                <ShieldCheck className="w-5 h-5" />
                <span>قوانین و ضوابط ثبت دیدگاه در گیم‌هاب</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-300 leading-relaxed list-disc list-inside">
                <li>
                  <strong className="text-white">بررسی توسط ادمین:</strong> تمام دیدگاه‌ها پیش از انتشار توسط تیم مدیریت بررسی و تایید می‌شوند.
                </li>
                <li>
                  <strong className="text-white">اسپویل داستانی:</strong> لطفاً از لو دادن بخش‌های حساس و پایان داستان بازی بدون هشدار خودداری کنید.
                </li>
                <li>
                  <strong className="text-white">احترام و ادب:</strong> هرگونه توهین، بحث‌های نامرتبط یا تبلیغات تایید نخواهند شد.
                </li>
                <li>
                  <strong className="text-white">تجربه شخصی:</strong> امتیاز و نقد خود را بر اساس تجربه واقعی از اجرای بازی و گرافیک آن ثبت نمایید.
                </li>
              </ul>
            </div>

            {/* فرم ثبت نظر / پاسخ */}
            <div id="comment-form-section" className="bg-gray-900/40 border border-gray-800 rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-green-400" />
                  {replyToComment ? (
                    <span>ارسال پاسخ به دیدگاه <strong className="text-green-400">{replyToComment.userName}</strong></span>
                  ) : (
                    <span>ثبت نظر و امتیاز شما به این بازی</span>
                  )}
                </h3>
                <span className="text-[11px] px-2.5 py-0.5 bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 rounded-lg font-bold">
                  نیازمند تایید مدیر
                </span>
              </div>

              {/* باکس وضعیت پاسخ دادن */}
              {replyToComment && (
                <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/30 rounded-2xl mb-4 text-xs">
                  <div className="flex items-center gap-2 text-gray-300">
                    <CornerDownLeft className="w-4 h-4 text-green-400 shrink-0" />
                    <span>در حال پاسخ به: <strong>{replyToComment.userName}</strong> «{replyToComment.text}...»</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCancelReply}
                    className="text-red-400 hover:text-red-300 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>لغو پاسخ</span>
                  </button>
                </div>
              )}

              <p className="text-gray-400 text-xs mb-6">
                تجربه شخصی خود را با سایر بازیکنان به اشتراک بگذارید. نظر شما پس از تایید ادمین نمایش داده می‌شود.
              </p>

              <form onSubmit={handleAddReview} className="space-y-4">
                {!replyToComment && (
                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-2">امتیاز شما به بازی (از ۱۰):</label>
                    <div className="flex items-center gap-1 sm:gap-2">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setUserRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className={`p-1 transition-all cursor-pointer ${
                            star <= (hoverRating || userRating) ? 'text-yellow-400 scale-110' : 'text-gray-700'
                          }`}
                        >
                          <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-yellow-400 font-mono mr-2">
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
                        ? `پاسخ خود به ${replyToComment.userName} را بنویسید...`
                        : 'نظرتان درباره داستان، گیم‌پلی، گرافیک و نقاط مثبت/منفی بازی بنویسید...'
                    }
                    className="w-full bg-gray-950 text-white p-4 rounded-2xl border border-gray-800 text-xs sm:text-sm focus:border-green-500 focus:outline-none resize-none"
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
                          ? 'bg-red-500 border-red-400 text-white shadow-[0_0_10px_rgba(239,68,68,0.4)]'
                          : 'border-gray-700 bg-gray-950'
                      }`}
                    >
                      {isSpoiler && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold">
                      <AlertTriangle className={`w-4 h-4 ${isSpoiler ? 'text-red-400' : 'text-gray-500'}`} />
                      <span className={isSpoiler ? 'text-red-400' : 'text-gray-400'}>
                        این دیدگاه حاوی اسپویل داستانی است (پنهان‌سازی متن برای دیگران)
                      </span>
                    </div>
                  </label>

                  <div className="flex items-center gap-2 justify-end">
                    {replyToComment && (
                      <button
                        type="button"
                        onClick={handleCancelReply}
                        className="px-4 py-3 bg-gray-900 hover:bg-gray-800 text-gray-400 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        لغو
                      </button>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmittingComment}
                      className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-400 text-black font-black rounded-xl text-xs sm:text-sm transition-all cursor-pointer shadow-[0_0_20px_rgba(74,222,128,0.2)] disabled:opacity-60"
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
              <div className="flex items-center justify-between pb-2 border-b border-gray-800">
                <span className="text-sm font-bold text-white">نظرات و گفتگوهای کاربران</span>
                <span className="text-xs text-gray-500 font-mono font-bold">{reviewsList.length} دیدگاه اصلی</span>
              </div>

              {reviewsList.map((review, idx) => (
                <CommentItem
                  key={review._id || idx}
                  comment={review}
                  depth={0}
                  onReply={handleStartReply}
                  revealedSpoilers={revealedSpoilers}
                  toggleSpoilerReveal={toggleSpoilerReveal}
                />
              ))}

              {reviewsList.length === 0 && (
                <div className="bg-gray-900/20 border border-gray-800 rounded-2xl p-8 text-center text-gray-500 text-xs">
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

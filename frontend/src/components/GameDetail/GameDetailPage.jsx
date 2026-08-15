'use client';

import { useState, useMemo, useEffect } from 'react';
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

  // فرم ثبت نظر
  const [newComment, setNewComment] = useState('');
  const [userRating, setUserRating] = useState(9);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewsList, setReviewsList] = useState([]);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/v1';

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
          if (Array.isArray(data.comments)) {
            setReviewsList(data.comments);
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
  }, [gameId, API_URL]);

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

  const getScoreBadgeBg = (score) => {
    if (score >= 9) return 'bg-green-500/10 border-green-500/30 text-green-400';
    if (score >= 7.5) return 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400';
    return 'bg-orange-500/10 border-orange-500/30 text-orange-400';
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedLink(true);
      showToast('success', 'لینک صفحه کپی شد.');
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newReviewObj = {
      _id: Date.now().toString(),
      creator: {
        name: user?.name || user?.username || 'کاربر گیم‌هاب',
      },
      score: userRating,
      createdAt: new Date().toISOString(),
      body: newComment,
      likes: 0,
    };

    setReviewsList([newReviewObj, ...reviewsList]);
    setNewComment('');
    showSuccessAlert('نظر شما ثبت شد', 'دیدگاه و امتیاز شما با موفقیت برای این بازی ثبت گردید.');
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
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                isBookmarked
                  ? 'bg-green-500/20 border-green-500/40 text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.3)]'
                  : 'bg-gray-900/60 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
              }`}
              title="نشان کردن بازی"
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
            {/* فرم ثبت نظر */}
            <div className="bg-gray-900/40 border border-gray-800 rounded-3xl p-6 sm:p-8">
              <h3 className="text-base sm:text-lg font-black text-white mb-2 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-green-400" />
                ثبت نظر و امتیاز شما به این بازی
              </h3>
              <p className="text-gray-400 text-xs mb-6">
                تجربه شخصی خود را با سایر بازیکنان به اشتراک بگذارید.
              </p>

              <form onSubmit={handleAddReview} className="space-y-4">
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

                <div>
                  <textarea
                    rows={4}
                    required
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="نظرتان درباره داستان، گیم‌پلی، گرافیک و نقاط مثبت/منفی بازی بنویسید..."
                    className="w-full bg-gray-950 text-white p-4 rounded-2xl border border-gray-800 text-xs sm:text-sm focus:border-green-500 focus:outline-none resize-none"
                  ></textarea>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-400 text-black font-bold rounded-xl text-xs sm:text-sm transition-all cursor-pointer shadow-[0_0_20px_rgba(74,222,128,0.2)]"
                  >
                    <Send className="w-4 h-4" />
                    <span>ثبت دیدگاه</span>
                  </button>
                </div>
              </form>
            </div>

            {/* لیست نظرات ثبت شده */}
            <div className="space-y-4">
              {reviewsList.map((review, idx) => (
                <div
                  key={review._id || idx}
                  className="bg-gray-900/30 border border-gray-800/80 rounded-2xl p-5 sm:p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 font-bold text-sm">
                        {review.creator?.name ? review.creator.name[0] : 'U'}
                      </div>
                      <div>
                        <span className="font-bold text-white text-xs sm:text-sm block">
                          {review.creator?.name || 'کاربر گیم‌هاب'}
                        </span>
                        <span className="text-[11px] text-gray-500">
                          {review.createdAt ? new Date(review.createdAt).toLocaleDateString('fa-IR') : 'به‌تازگی'}
                        </span>
                      </div>
                    </div>

                    <div className="px-2.5 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded-lg text-xs font-black font-mono">
                      ★ {review.score || 9} / ۱۰
                    </div>
                  </div>

                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                    {review.body || review.text}
                  </p>
                </div>
              ))}

              {reviewsList.length === 0 && (
                <div className="bg-gray-900/20 border border-gray-800 rounded-2xl p-8 text-center text-gray-500 text-xs">
                  هنوز نظری برای این بازی ثبت نشده است. شما اولین نفری باشید که نظر خود را به اشتراک می‌گذارید!
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  Search,
  Grid,
  List,
  Star,
  Eye,
  MessageSquare,
  Calendar,
  Sparkles,
  TrendingUp,
  Flame,
  ChevronDown,
  ArrowLeft,
  Filter,
  X,
  Award,
  Layers,
  Gamepad2,
  SlidersHorizontal,
  Loader2,
} from 'lucide-react';

// ایمپورت Swiper برای اسلایدر ژانرها
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Scrollbar, Mousewheel } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/scrollbar';

const GENRES = [
  { id: 'all', name: 'همه سبک‌ها', icon: Sparkles },
  { id: 'اکشن', name: 'اکشن', icon: Flame },
  { id: 'نقش‌آفرینی (RPG)', name: 'نقش‌آفرینی (RPG)', icon: Star },
  { id: 'جهان‌باز (Open World)', name: 'جهان‌باز (Open World)', icon: TrendingUp },
  { id: 'ماجراجویی', name: 'ماجراجویی', icon: Sparkles },
  { id: 'شوتر اول‌شخص (FPS)', name: 'شوتر اول‌شخص (FPS)', icon: Layers },
  { id: 'شوتر سوم‌شخص', name: 'شوتر سوم‌شخص', icon: Layers },
  { id: 'ترسناک و بقا', name: 'ترسناک و بقا', icon: Flame },
  { id: 'مسابقه‌ای (Racing)', name: 'مسابقه‌ای (Racing)', icon: TrendingUp },
  { id: 'استراتژیک', name: 'استراتژیک', icon: Layers },
  { id: 'ورزشی', name: 'ورزشی', icon: Award },
  { id: 'مبارزه‌ای', name: 'مبارزه‌ای', icon: Flame },
  { id: 'شبیه‌ساز', name: 'شبیه‌ساز', icon: Gamepad2 },
  { id: 'معمایی و پازل', name: 'معمایی و پازل', icon: Sparkles },
  { id: 'علمی‌تخیلی', name: 'علمی‌تخیلی', icon: Sparkles },
  { id: 'مخفی‌کاری', name: 'مخفی‌کاری', icon: Layers },
  { id: 'هک اند اسلش', name: 'هک اند اسلش', icon: Flame },
  { id: 'سولزلایک (Souls-like)', name: 'سولزلایک (Souls-like)', icon: Star },
  { id: 'چندنفره آنلاین', name: 'چندنفره آنلاین', icon: Gamepad2 },
];

const PLATFORMS = [
  { id: 'all', name: 'همه پلتفرم‌ها' },
  { id: 'PC', name: 'PC' },
  { id: 'PlayStation 5', name: 'PlayStation 5' },
  { id: 'PlayStation 4', name: 'PlayStation 4' },
  { id: 'Xbox Series X/S', name: 'Xbox Series X/S' },
  { id: 'Nintendo Switch', name: 'Nintendo Switch' },
];

const SORT_OPTIONS = [
  { id: 'newest', name: 'جدیدترین بازی‌ها' },
  { id: 'highest_critic', name: 'بالاترین امتیاز منتقدین' },
  { id: 'popular', name: 'محبوب‌ترین و پربازدیدترین' },
  { id: 'reviews', name: 'بیشترین تعداد نقد' },
];

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80';

export default function AllGamesPage() {
  const [gamesList, setGamesList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [viewMode, setViewMode] = useState('grid');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [selectedSort, setSelectedSort] = useState('newest');
  const [searchTerm, setSearchTerm] = useState('');
  const [onlyMasterpieces, setOnlyMasterpieces] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/v1';

  // دریافت بازی‌ها از سرور بک‌اند
  useEffect(() => {
    async function fetchCatalogGames() {
      setIsLoading(true);
      try {
        const res = await fetch(`${API_URL}/catalog`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setGamesList(data);
          } else {
            setGamesList([]);
          }
        }
      } catch (err) {
        console.error('Error loading games catalog:', err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchCatalogGames();
  }, [API_URL]);

  const getScoreColor = (score) => {
    if (score >= 9) return 'text-green-400 border-green-500/30 bg-green-500/10';
    if (score >= 7.5) return 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10';
    return 'text-orange-400 border-orange-500/30 bg-orange-500/10';
  };

  const filteredGames = useMemo(() => {
    return gamesList
      .filter((game) => {
        const title = game.title || '';
        const genres = Array.isArray(game.genres) ? game.genres : [game.genres || ''];
        const dev = game.developer || game.publisher || '';
        const platforms = Array.isArray(game.platforms) ? game.platforms : [game.platforms || ''];

        // Search
        const matchesSearch =
          title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          genres.some((g) => g.toLowerCase().includes(searchTerm.toLowerCase())) ||
          dev.toLowerCase().includes(searchTerm.toLowerCase());

        // Genre
        const matchesGenre =
          selectedGenre === 'all' ||
          genres.some((g) => g.includes(selectedGenre) || selectedGenre.includes(g));

        // Platform
        const matchesPlatform =
          selectedPlatform === 'all' ||
          platforms.some((p) => p.toLowerCase().includes(selectedPlatform.toLowerCase()));

        // Masterpiece filter (Rating >= 9.0)
        const score = Number(game.ratingAverage) || 8.5;
        const matchesMasterpiece = !onlyMasterpieces || score >= 9.0;

        return matchesSearch && matchesGenre && matchesPlatform && matchesMasterpiece;
      })
      .sort((a, b) => {
        if (selectedSort === 'newest') {
          return new Date(b.createdAt || b.releaseDate || 0) - new Date(a.createdAt || a.releaseDate || 0);
        } else if (selectedSort === 'highest_critic') {
          return (Number(b.ratingAverage) || 0) - (Number(a.ratingAverage) || 0);
        } else if (selectedSort === 'popular') {
          return (b.viewsCount || 1000) - (a.viewsCount || 1000);
        } else if (selectedSort === 'reviews') {
          return (b.commentCount || 0) - (a.commentCount || 0);
        }
        return 0;
      });
  }, [gamesList, searchTerm, selectedGenre, selectedPlatform, onlyMasterpieces, selectedSort]);

  const displayedGames = filteredGames.slice(0, visibleCount);

  // دریافت لینک عکس مناسب
  const getImageUrl = (image) => {
    if (!image) return FALLBACK_IMAGE;
    if (image.startsWith('http')) return image;
    return `http://localhost:5000/games/covers/${image}`;
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-100 selection:bg-green-500 selection:text-black relative" dir="rtl">
      {/* دکوراسیون پس‌زمینه نئونی و گرید با رنگ‌های گیمینگ (آبی، رز، سبز) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 bg-cyber-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70"></div>
        {/* هاله بالایی سبز زمردی */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-green-500/15 rounded-full blur-[120px]"></div>
        {/* هاله آبی گیمینگی سمت راست */}
        <div className="absolute top-32 -right-20 w-[500px] h-[500px] bg-blue-500/15 dark:bg-blue-600/15 rounded-full blur-[140px] animate-pulse"></div>
        {/* هاله قرمز/زرشکی گیمینگی سمت چپ */}
        <div
          className="absolute top-1/2 -left-20 w-[450px] h-[450px] bg-rose-500/15 dark:bg-red-600/15 rounded-full blur-[140px] animate-pulse"
          style={{ animationDelay: '2s' }}
        ></div>
        {/* هاله نیلی ملایم پایین */}
        <div
          className="absolute bottom-20 right-1/4 w-[450px] h-[450px] bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-[130px] animate-pulse"
          style={{ animationDelay: '3.5s' }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-20">
        {/* هدر صفحه */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500/10 via-emerald-500/10 to-rose-500/10 border border-blue-500/25 dark:border-emerald-500/25 mb-4 shadow-[0_0_20px_rgba(59,130,246,0.15)] backdrop-blur-md">
            <Gamepad2 className="w-4 h-4 text-blue-500 dark:text-emerald-400 animate-pulse" />
            <span className="text-blue-600 dark:text-emerald-300 text-xs font-black">آرشیو و کاتالوگ جامع بازی‌های گیم‌هاب</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            بانک اطلاعات و نقد تخصصی <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">بازی‌ها</span>
          </h1>
          <p className="text-gray-400 text-xs sm:text-base leading-relaxed">
            بررسی نمرات منتقدین، مقایسه سیستم‌های سخت‌افزاری مورد نیاز و مشاهده جدیدترین بازی‌های منتشر شده در پلتفرم‌های مختلف
          </p>
        </div>

        {/* فیلترهای سبک با Swiper روان و اسکرول‌بار نئونی */}
        <div className="relative mb-8">
          <Swiper
            modules={[FreeMode, Scrollbar, Mousewheel]}
            freeMode={true}
            mousewheel={{ forceToAxis: true }}
            slidesPerView="auto"
            spaceBetween={10}
            scrollbar={{
              draggable: true,
              hide: false,
            }}
            className="!pb-4 cursor-grab active:cursor-grabbing"
          >
            {GENRES.map((genre) => {
              const Icon = genre.icon;
              const isSelected = selectedGenre === genre.id;
              return (
                <SwiperSlide key={genre.id} className="!w-auto">
                  <button
                    onClick={() => setSelectedGenre(genre.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap border ${
                      isSelected
                        ? 'bg-gradient-to-r from-blue-600 via-emerald-500 to-green-500 text-white border-transparent shadow-[0_0_20px_rgba(59,130,246,0.35)] scale-105'
                        : 'bg-gray-900/60 text-gray-400 hover:text-white border-gray-800 hover:border-gray-700'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{genre.name}</span>
                  </button>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        {/* نوار جستجو و فیلترهای پیشرفته */}
        <div className="w-full max-w-full overflow-hidden bg-gray-900/60 backdrop-blur-xl border border-gray-800 rounded-3xl p-3.5 sm:p-6 mb-10 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 items-center">
            {/* سرچ باکس */}
            <div className="w-full lg:col-span-4 relative">
              <Search className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="جستجوی عنوان بازی، استودیو یا سبک..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full max-w-full bg-gray-950 text-white pr-10 pl-9 py-3 rounded-2xl border border-gray-800 text-xs sm:text-sm focus:border-blue-500 dark:focus:border-green-500 focus:outline-none transition-all"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* انتخاب پلتفرم */}
            <div className="w-full lg:col-span-3">
              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
                className="w-full max-w-full bg-gray-950 text-white p-3 rounded-2xl border border-gray-800 text-xs sm:text-sm focus:border-blue-500 dark:focus:border-green-500 focus:outline-none cursor-pointer truncate"
              >
                {PLATFORMS.map((p) => (
                  <option key={p.id} value={p.id} className="bg-slate-900 text-white">
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            {/* مرتب‌سازی */}
            <div className="w-full lg:col-span-3">
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="w-full max-w-full bg-gray-950 text-white p-3 rounded-2xl border border-gray-800 text-xs sm:text-sm focus:border-blue-500 dark:focus:border-green-500 focus:outline-none cursor-pointer truncate"
              >
                {SORT_OPTIONS.map((s) => (
                  <option key={s.id} value={s.id} className="bg-slate-900 text-white">
                    مرتب‌سازی: {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* حالت نمایش (گرید / لیست) + فیلتر شاهکار */}
            <div className="w-full lg:col-span-2 flex items-center justify-between gap-2">
              <button
                onClick={() => setOnlyMasterpieces(!onlyMasterpieces)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl text-xs font-bold transition-all cursor-pointer border truncate ${
                  onlyMasterpieces
                    ? 'bg-rose-500/15 text-rose-500 border-rose-500/40 shadow-[0_0_15px_rgba(244,63,94,0.25)]'
                    : 'bg-gray-950 text-gray-400 border-gray-800 hover:text-white'
                }`}
                title="نمایش فقط بازی‌های نمره ۹ به بالا"
              >
                <Star className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">شاهکارها</span>
              </button>

              <div className="flex items-center bg-gray-950 p-1 rounded-2xl border border-gray-800 shrink-0">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-xl transition-all cursor-pointer ${
                    viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                  title="نمایش شبکه‌ای"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-xl transition-all cursor-pointer ${
                    viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                  title="نمایش لیستی"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* لیست بازی‌ها */}
        {isLoading ? (
          <div className="py-24 flex flex-col items-center justify-center gap-4 text-center">
            <Loader2 className="w-12 h-12 text-green-400 animate-spin" />
            <p className="text-gray-400 font-bold text-sm">در حال بارگذاری کاتالوگ بازی‌ها از سرور...</p>
          </div>
        ) : displayedGames.length === 0 ? (
          <div className="bg-gray-900/30 border border-gray-800 rounded-3xl p-12 text-center max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-gray-800/80 border border-gray-700 flex items-center justify-center text-gray-500 mx-auto mb-4">
              <Gamepad2 className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">بازی‌ای با این مشخصات یافت نشد</h3>
            <p className="text-gray-400 text-xs mb-6 leading-relaxed">
              لطفاً فیلترها را تغییر داده یا از عبارت دیگری برای جستجو استفاده کنید.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedGenre('all');
                setSelectedPlatform('all');
                setOnlyMasterpieces(false);
              }}
              className="px-6 py-2.5 bg-green-500 text-black rounded-xl text-xs font-bold hover:bg-green-400 transition-all cursor-pointer"
            >
              پاکسازی همه فیلترها
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayedGames.map((game, idx) => {
              const gameId = game._id || game.slug || game.id || idx;
              const imageUrl = getImageUrl(game.image);
              const genres = Array.isArray(game.genres) ? game.genres : [game.genres || 'عمومی'];
              const platforms = Array.isArray(game.platforms) ? game.platforms : [game.platforms || 'PC'];
              const score = Number(game.ratingAverage) || 8.5;
              const isComingSoon = game.status === 'coming-soon';

              const CardContent = (
                <div className={`group relative bg-gray-900/40 backdrop-blur-sm border rounded-3xl overflow-hidden transition-all duration-300 flex flex-col justify-between h-full ${
                  isComingSoon
                    ? 'border-yellow-500/30 opacity-90 cursor-not-allowed select-none'
                    : 'border-gray-800/80 hover:border-green-500/50 hover:-translate-y-1.5 hover:shadow-[0_15px_35px_rgba(74,222,128,0.15)] cursor-pointer'
                }`}>
                  <div>
                    {/* تصویر کاور با بج نمره یا وضعیت */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-gray-950">
                      <img
                        src={imageUrl}
                        alt={game.title}
                        className={`w-full h-full object-cover transition-transform duration-500 ${
                          isComingSoon ? 'grayscale-[35%]' : 'group-hover:scale-105'
                        }`}
                        onError={(e) => {
                          e.target.src = FALLBACK_IMAGE;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-80"></div>

                      {/* بج وضعیت به‌زودی یا نمره */}
                      <div className="absolute top-3 left-3">
                        {isComingSoon ? (
                          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-black border border-yellow-500/50 bg-yellow-500/20 text-yellow-300 backdrop-blur-md shadow-[0_0_15px_rgba(234,179,8,0.3)] animate-pulse">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>به‌زودی</span>
                          </div>
                        ) : (
                          <div
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-black border backdrop-blur-md ${getScoreColor(
                              score
                            )}`}
                          >
                            <Star className="w-3 h-3 fill-current" />
                            <span>{score}</span>
                          </div>
                        )}
                      </div>

                      {/* بج ژانر اصلی */}
                      <div className="absolute bottom-3 right-3">
                        <span className="px-2.5 py-1 bg-black/75 backdrop-blur-md border border-white/10 text-white rounded-lg text-[10px] font-bold">
                          {genres[0]}
                        </span>
                      </div>
                    </div>

                    {/* اطلاعات بازی */}
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h3 className={`text-base font-bold transition-colors line-clamp-1 ${
                          isComingSoon ? 'text-gray-200' : 'text-white group-hover:text-green-400'
                        }`}>
                          {game.title}
                        </h3>
                      </div>

                      {/* نمایش تمام ژانرهای این بازی */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {genres.map((genre, gIdx) => (
                          <span
                            key={gIdx}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                              isComingSoon
                                ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
                                : 'bg-green-500/10 border-green-500/20 text-green-400'
                            }`}
                          >
                            {genre}
                          </span>
                        ))}
                      </div>

                      <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed mb-3">
                        {game.tagline || game.shortDescription || game.description || 'نقد و بررسی کامل بازی در گیم‌هاب'}
                      </p>

                      {/* سازنده و تاریخ */}
                      <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-800/80">
                        <span>{game.developer || game.publisher || 'استودیو بازی‌سازی'}</span>
                        <span>{game.releaseDate?.slice(0, 4) || (isComingSoon ? 'به‌زودی' : '۲۰۲۴')}</span>
                      </div>
                    </div>
                  </div>

                  {/* فوتر کارت با پلتفرم‌ها */}
                  <div className="px-5 pb-5 pt-0 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {platforms.slice(0, 3).map((plat, pIdx) => (
                        <span key={pIdx} className="px-2 py-0.5 bg-gray-950 border border-gray-800 text-gray-400 rounded-md text-[10px] font-mono">
                          {plat}
                        </span>
                      ))}
                    </div>

                    {isComingSoon ? (
                      <span className="text-xs font-bold text-yellow-400/90 flex items-center gap-1">
                        <span>غیرقابل دسترسی</span>
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-green-400 group-hover:translate-x-[-3px] transition-transform flex items-center gap-1">
                        <span>مشاهده نقد</span>
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              );

              return isComingSoon ? (
                <div key={gameId} title="این بازی هنوز منتشر نشده و به زودی به آرشیو اضافه خواهد شد">
                  {CardContent}
                </div>
              ) : (
                <Link key={gameId} href={`/games/${gameId}`}>
                  {CardContent}
                </Link>
              );
            })}
          </div>
        ) : (
          /* حالت نمایش لیستی */
          <div className="flex flex-col gap-4">
            {displayedGames.map((game, idx) => {
              const gameId = game._id || game.slug || game.id || idx;
              const imageUrl = getImageUrl(game.image);
              const genres = Array.isArray(game.genres) ? game.genres : [game.genres || 'عمومی'];
              const platforms = Array.isArray(game.platforms) ? game.platforms : [game.platforms || 'PC'];
              const score = Number(game.ratingAverage) || 8.5;
              const isComingSoon = game.status === 'coming-soon';

              const ListCardContent = (
                <div className={`group bg-gray-900/40 backdrop-blur-sm border rounded-3xl p-4 sm:p-5 transition-all duration-300 flex flex-col sm:flex-row items-center gap-5 justify-between ${
                  isComingSoon
                    ? 'border-yellow-500/30 opacity-90 cursor-not-allowed select-none'
                    : 'border-gray-800/80 hover:border-green-500/50 hover:shadow-[0_10px_30px_rgba(74,222,128,0.1)] cursor-pointer'
                }`}>
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="w-24 h-24 sm:w-32 sm:h-24 rounded-2xl overflow-hidden bg-gray-950 shrink-0 border border-gray-800 relative">
                      <img src={imageUrl} alt={game.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      {isComingSoon && (
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center">
                          <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-300 border border-yellow-500/40 rounded-lg text-[10px] font-bold">
                            به‌زودی
                          </span>
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <h3 className={`text-base sm:text-lg font-bold transition-colors ${
                          isComingSoon ? 'text-gray-200' : 'text-white group-hover:text-green-400'
                        }`}>
                          {game.title}
                        </h3>
                        {isComingSoon && (
                          <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 rounded-lg text-[10px] font-bold">
                            به‌زودی
                          </span>
                        )}
                      </div>

                      {/* نمایش تمام ژانرها در حالت لیستی */}
                      <div className="flex flex-wrap gap-1 mb-2">
                        {genres.map((genre, gIdx) => (
                          <span
                            key={gIdx}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                              isComingSoon
                                ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
                                : 'bg-green-500/10 border-green-500/20 text-green-400'
                            }`}
                          >
                            {genre}
                          </span>
                        ))}
                      </div>

                      <p className="text-gray-400 text-xs line-clamp-1 mb-2">
                        {game.tagline || game.shortDescription || 'نقد و بررسی کامل بازی در گیم‌هاب'}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>سازنده: {game.developer || game.publisher || '-'}</span>
                        <span>موتور: {game.engine || '-'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-800">
                    <div className="flex flex-wrap gap-1">
                      {platforms.map((p, pIdx) => (
                        <span key={pIdx} className="px-2 py-0.5 bg-gray-950 text-gray-400 rounded text-[10px]">
                          {p}
                        </span>
                      ))}
                    </div>

                    {isComingSoon ? (
                      <div className="px-3 py-1.5 rounded-xl text-xs font-black border border-yellow-500/30 bg-yellow-500/10 text-yellow-400">
                        به‌زودی
                      </div>
                    ) : (
                      <div className={`px-3 py-1.5 rounded-xl text-xs font-black border ${getScoreColor(score)}`}>
                        ★ {score}
                      </div>
                    )}
                  </div>
                </div>
              );

              return isComingSoon ? (
                <div key={gameId} title="این بازی هنوز منتشر نشده است">
                  {ListCardContent}
                </div>
              ) : (
                <Link key={gameId} href={`/games/${gameId}`}>
                  {ListCardContent}
                </Link>
              );
            })}
          </div>
        )}

        {/* دکمه بارگذاری بیشتر */}
        {visibleCount < filteredGames.length && (
          <div className="text-center mt-12">
            <button
              onClick={() => setVisibleCount((prev) => prev + 8)}
              className="px-8 py-3.5 bg-gray-900 hover:bg-gray-800 text-white font-bold rounded-2xl text-xs sm:text-sm transition-all border border-gray-800 hover:border-gray-700 cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.5)]"
            >
              نمایش بازی‌های بیشتر (+۸ بازی)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
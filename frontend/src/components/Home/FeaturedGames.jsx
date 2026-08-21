import { useState } from "react";
import Link from "next/link";
import { Flame, Sparkles, Calendar, MessageSquare, ArrowLeft, ChevronLeft, ChevronRight, Gamepad2 } from "lucide-react";
import { getScoreColor, DEFAULT_FALLBACK_IMAGE } from "./homeData";

// ایمپورت Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function FeaturedGames({ games = [], isLoading = false }) {
  const [swiperInstance, setSwiperInstance] = useState(null);

  const items = Array.isArray(games) ? games.slice(0, 8) : [];

  return (
    <div className="mb-20">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-500/10 rounded-xl border border-green-500/20">
            <Flame className="w-6 h-6 text-green-400" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">بازی‌های برگزیده</h2>
            <p className="text-gray-400 text-xs sm:text-sm">عناوین داغ و پیشنهادی منتقدین گیم‌هاب</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => swiperInstance?.slidePrev()}
              aria-label="قبلی"
              className="p-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white hover:border-green-500/40 cursor-pointer transition-all active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => swiperInstance?.slideNext()}
              aria-label="بعدی"
              className="p-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white hover:border-green-500/40 cursor-pointer transition-all active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          <Link
            href="/games"
            className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-green-400 hover:text-green-300 transition-colors group"
          >
            <span>مشاهده همه</span>
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-gray-900/40 border border-gray-800 rounded-2xl overflow-hidden p-0 animate-pulse"
            >
              <div className="aspect-video bg-gray-800/60"></div>
              <div className="p-5 space-y-3">
                <div className="h-4 bg-gray-800 rounded w-1/3"></div>
                <div className="h-5 bg-gray-800 rounded w-3/4"></div>
                <div className="h-3 bg-gray-800 rounded w-full"></div>
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? null : (
        <Swiper
          onSwiper={setSwiperInstance}
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          pagination={{
            clickable: true,
            bulletActiveClass: '!bg-green-500 !w-6 !rounded-full',
          }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}
          className="!pb-12"
        >
        {items.map((game, idx) => {
          const gameId = game._id || game.slug || game.id || idx;
          const imageUrl = game.image?.startsWith('http')
            ? game.image
            : game.image
            ? `http://localhost:5000/games/covers/${game.image}`
            : DEFAULT_FALLBACK_IMAGE;

          const categoryName = Array.isArray(game.genres)
            ? game.genres[0]
            : game.category?.title || game.category || 'اکشن';

          const score = Number(game.ratingAverage || game.criticScore || 9.0);
          const isComingSoon = game.status === 'coming-soon';

          const FeaturedCardBody = (
            <div
              className={`group relative bg-slate-900/70 backdrop-blur-md rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col h-full justify-between shadow-lg ${
                isComingSoon
                  ? 'border-yellow-500/30 opacity-90 cursor-not-allowed select-none'
                  : 'border-slate-800/80 hover:border-green-500/60 hover:shadow-[0_0_35px_rgba(34,197,94,0.25)] hover:bg-slate-800/80 cursor-pointer'
              }`}
            >
              <div>
                <div className="aspect-video overflow-hidden relative bg-slate-800">
                  <img
                    src={imageUrl}
                    alt={game.title}
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      isComingSoon ? 'grayscale-[35%]' : 'group-hover:scale-105'
                    }`}
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_FALLBACK_IMAGE;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/30 to-transparent"></div>

                  {/* بج وضعیت / امتیاز */}
                  <div className="absolute top-3 right-3">
                    {isComingSoon ? (
                      <span className="bg-yellow-500/20 backdrop-blur-md px-2.5 py-1 rounded-lg border border-yellow-500/40 text-[10px] font-black text-yellow-300 animate-pulse">
                        به‌زودی
                      </span>
                    ) : (
                      <div className="bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/15 text-[10px] font-bold text-green-400 shadow-md">
                        ★ {score}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                        isComingSoon
                          ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
                          : 'bg-green-500/10 border-green-500/20 text-green-400'
                      }`}
                    >
                      {categoryName}
                    </span>
                    <div className="flex items-center gap-1 text-gray-400 text-xs">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{game.releaseDate?.slice(0, 4) || (isComingSoon ? 'به‌زودی' : '۲۰۲۴')}</span>
                    </div>
                  </div>

                  <h3
                    className={`text-lg sm:text-xl font-black mb-2 transition-colors line-clamp-1 ${
                      isComingSoon ? 'text-gray-200' : 'text-white group-hover:text-green-400'
                    }`}
                  >
                    {game.title}
                  </h3>

                  <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed mb-4">
                    {game.tagline || game.shortDescription || 'نقد و بررسی کامل و امتیازات این بازی در گیم‌هاب'}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between border-t border-gray-800/80 text-xs">
                <span className="text-gray-400 truncate max-w-[50%]">
                  {game.developer || game.publisher || 'گیم‌هاب'}
                </span>
                {isComingSoon ? (
                  <span className="text-yellow-400/80 font-bold">به‌زودی</span>
                ) : (
                  <span className="text-green-400 font-bold flex items-center gap-1 group-hover:translate-x-[-3px] transition-transform">
                    <span>مشاهده بررسی</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
            </div>
          );

          return (
            <SwiperSlide key={gameId} className="h-auto">
              {isComingSoon ? (
                <div title="این بازی به زودی منتشر خواهد شد">{FeaturedCardBody}</div>
              ) : (
                <Link href={`/games/${gameId}`}>{FeaturedCardBody}</Link>
              )}
            </SwiperSlide>
          );
        })}
      </Swiper>
      )}
    </div>
  );
}

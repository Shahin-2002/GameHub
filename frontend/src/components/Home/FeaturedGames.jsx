import Link from "next/link";
import { Flame, Sparkles, Calendar, MessageSquare, ArrowLeft } from "lucide-react";
import { FEATURED_GAMES, getScoreColor, DEFAULT_FALLBACK_IMAGE } from "./homeData";

export default function FeaturedGames() {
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
        <Link
          href="/games"
          className="flex items-center gap-1.5 text-sm font-bold text-green-400 hover:text-green-300 transition-colors group"
        >
          <span>مشاهده همه</span>
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURED_GAMES.map((game) => (
          <Link
            key={game.id}
            href={`/games/${game.id}`}
            className="group relative bg-gray-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-800 hover:border-green-500/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(74,222,128,0.2)] flex flex-col"
          >
            {game.isNew && (
              <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-green-500 to-emerald-500 text-black px-3 py-1 rounded-full text-xs font-black flex items-center gap-1 shadow-[0_0_20px_rgba(74,222,128,0.4)]">
                <Sparkles className="w-3 h-3" />
                جدید
              </div>
            )}

            <div className="aspect-video overflow-hidden relative bg-gray-800">
              <img
                src={game.image}
                alt={game.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.src = DEFAULT_FALLBACK_IMAGE;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-green-400 text-xs font-bold px-2.5 py-1 bg-green-500/10 rounded-lg border border-green-500/20">
                    {game.category}
                  </span>
                  <div className="flex items-center gap-1 text-gray-400 text-xs">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{game.releaseDate}</span>
                  </div>
                </div>

                <h3 className="text-xl font-black text-white mb-4 group-hover:text-green-400 transition-colors">
                  {game.title}
                </h3>

                {/* امتیازات */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-gray-800/60 rounded-xl p-3 border border-gray-700/60">
                    <div className="text-gray-400 text-xs mb-1 font-medium">
                      امتیاز منتقدین
                    </div>
                    <div
                      className={`text-2xl font-black ${getScoreColor(
                        game.criticScore
                      )}`}
                    >
                      {game.criticScore}
                    </div>
                  </div>
                  <div className="bg-gray-800/60 rounded-xl p-3 border border-gray-700/60">
                    <div className="text-gray-400 text-xs mb-1 font-medium">
                      امتیاز کاربران
                    </div>
                    <div
                      className={`text-2xl font-black ${getScoreColor(
                        game.userScore
                      )}`}
                    >
                      {game.userScore}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-800/80">
                <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                  <MessageSquare className="w-4 h-4 text-green-400" />
                  <span>{game.reviews} نقد</span>
                </div>
                <span className="bg-green-500/10 group-hover:bg-green-500/20 text-green-400 px-4 py-2 rounded-xl font-bold text-xs transition-all duration-300 border border-green-500/20 group-hover:border-green-500/40 flex items-center gap-1">
                  مشاهده بررسی
                  <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";
import { MessageSquare, Eye, ArrowLeft, Star } from "lucide-react";

export default function GameCard({ game }) {
  const gameId = game._id || game.slug || game.id;
  const imageUrl = game.image?.startsWith('http')
    ? game.image
    : game.image
    ? `http://localhost:5000/games/covers/${game.image}`
    : 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80';

  const categoryName = Array.isArray(game.genres)
    ? game.genres[0]
    : game.category?.title || game.category || 'اکشن';

  const score = Number(game.ratingAverage || game.criticScore || 8.5);
  const isComingSoon = game.status === 'coming-soon';

  const getScoreBadge = (val) => {
    if (val >= 9) return 'text-green-400';
    if (val >= 7.5) return 'text-yellow-400';
    return 'text-orange-400';
  };

  const CardBody = (
    <div
      className={`group bg-slate-900/60 backdrop-blur-md rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between h-full shadow-lg ${
        isComingSoon
          ? 'border-yellow-500/30 opacity-90 cursor-not-allowed select-none'
          : 'border-slate-800/80 hover:border-green-500/50 hover:bg-slate-800/80 hover:shadow-[0_0_30px_rgba(34,197,94,0.15)] cursor-pointer'
      }`}
    >
      <div className="flex gap-4 p-4">
        {/* عکس بازی */}
        <div className="flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden relative bg-slate-800">
          <img
            src={imageUrl}
            alt={game.title}
            className={`w-full h-full object-cover transition-transform duration-500 ${
              isComingSoon ? 'grayscale-[35%]' : 'group-hover:scale-110'
            }`}
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent"></div>
          {isComingSoon && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center">
              <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-300 border border-yellow-500/40 rounded-lg text-[9px] font-bold">
                به‌زودی
              </span>
            </div>
          )}
        </div>

        {/* محتوا */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded-md border ${
                  isComingSoon
                    ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
                    : 'bg-green-500/10 border-green-500/20 text-green-400'
                }`}
              >
                {categoryName}
              </span>
            </div>
            <div className="text-gray-500 text-xs font-mono">
              {game.releaseDate?.slice(0, 4) || (isComingSoon ? 'به‌زودی' : '۲۰۲۴')}
            </div>
          </div>

          <h3
            className={`text-base font-black mb-2 transition-colors truncate ${
              isComingSoon ? 'text-gray-200' : 'text-white group-hover:text-green-400'
            }`}
          >
            {game.title}
          </h3>

          {/* امتیازات یا وضعیت */}
          <div className="flex items-center gap-3 mb-2">
            {isComingSoon ? (
              <span className="text-yellow-400 text-xs font-bold">در انتظار انتشار</span>
            ) : (
              <div className="flex items-center gap-1">
                <span className="text-gray-400 text-xs">امتیاز:</span>
                <span className={`font-black text-xs ${getScoreBadge(score)}`}>
                  ★ {score}
                </span>
              </div>
            )}
            <div className="w-px h-3 bg-gray-700"></div>
            <div className="text-gray-400 text-xs truncate">
              {game.developer || game.publisher || 'استودیو بازی‌سازی'}
            </div>
          </div>
        </div>
      </div>

      {/* فوتر کارت */}
      <div className="px-4 pb-4 pt-0 flex items-center justify-between text-xs text-gray-500 border-t border-gray-800/40 mt-1 pt-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{game.commentCount || game.reviews || 0} نقد</span>
          </div>
        </div>

        {isComingSoon ? (
          <div className="text-yellow-400/80 font-bold text-[11px]">
            <span>به‌زودی در دسترس قرار می‌گیرد</span>
          </div>
        ) : (
          <div className="text-green-400 font-bold flex items-center gap-1 group-hover:translate-x-[-2px] transition-transform">
            <span>مشاهده جزئیات</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </div>
        )}
      </div>
    </div>
  );

  if (isComingSoon) {
    return (
      <div title="این بازی به زودی منتشر خواهد شد و هنوز در دسترس نیست">
        {CardBody}
      </div>
    );
  }

  return <Link href={`/games/${gameId}`}>{CardBody}</Link>;
}

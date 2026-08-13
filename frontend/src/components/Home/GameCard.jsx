import Link from "next/link";
import { MessageSquare, Eye, ArrowLeft } from "lucide-react";
import { getScoreColor, DEFAULT_FALLBACK_IMAGE } from "./homeData";

export default function GameCard({ game }) {
  return (
    <Link
      href={`/games/${game.id}`}
      className="group bg-gray-900/40 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-800 hover:border-green-500/40 hover:bg-gray-900/60 transition-all duration-300 flex flex-col justify-between"
    >
      <div className="flex gap-4 p-4">
        {/* عکس بازی */}
        <div className="flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden relative bg-gray-800">
          <img
            src={game.image}
            alt={game.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              e.currentTarget.src = DEFAULT_FALLBACK_IMAGE;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>

        {/* محتوا */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="text-green-400 text-xs font-bold px-2 py-0.5 bg-green-500/10 rounded-md border border-green-500/20">
                {game.category}
              </span>
              {game.isNew && (
                <span className="text-black text-[10px] font-black px-1.5 py-0.5 bg-gradient-to-r from-green-400 to-emerald-400 rounded">
                  جدید
                </span>
              )}
            </div>
            <div className="text-gray-500 text-xs font-mono">
              {game.releaseDate}
            </div>
          </div>

          <h3 className="text-base font-black text-white mb-2 group-hover:text-green-400 transition-colors truncate">
            {game.title}
          </h3>

          {/* امتیازات */}
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center gap-1">
              <span className="text-gray-400 text-xs">منتقدین:</span>
              <span
                className={`font-black text-xs ${getScoreColor(
                  game.criticScore
                )}`}
              >
                {game.criticScore}
              </span>
            </div>
            <div className="w-px h-3 bg-gray-700"></div>
            <div className="flex items-center gap-1">
              <span className="text-gray-400 text-xs">کاربران:</span>
              <span
                className={`font-black text-xs ${getScoreColor(
                  game.userScore
                )}`}
              >
                {game.userScore}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 py-2.5 bg-gray-950/40 border-t border-gray-800/60 text-xs text-gray-400">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <MessageSquare className="w-3.5 h-3.5 text-gray-500" />
            <span>{game.reviews}</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5 text-gray-500" />
            <span>{game.views}</span>
          </div>
        </div>
        <span className="text-green-400 group-hover:text-green-300 font-bold flex items-center gap-1">
          خواندن نقد
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  );
}

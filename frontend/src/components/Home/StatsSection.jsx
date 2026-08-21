import { Gamepad2, Award, Users, Star } from "lucide-react";

export default function StatsSection({ stats }) {
  const gamesCount = stats?.gamesCount !== undefined ? `+${stats.gamesCount}` : "+۵۰۰";
  const reviewsCount = stats?.commentsCount !== undefined ? `+${stats.commentsCount}` : "+۱,۲۰۰";
  const usersCount = stats?.usersCount !== undefined ? `+${stats.usersCount}` : "+۵۰,۰۰۰";
  const averageScore = stats?.averageScore !== undefined ? `${stats.averageScore} ★` : "۹.۲ ★";

  const dynamicStats = [
    { 
      label: "بازی‌های نقد شده", 
      value: gamesCount, 
      icon: Gamepad2, 
      color: "text-emerald-500",
      bg: "bg-emerald-500/10 border-emerald-500/25",
      hoverBorder: "hover:border-emerald-500/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]"
    },
    { 
      label: "نقد و بررسی تخصصی", 
      value: reviewsCount, 
      icon: Award, 
      color: "text-blue-500",
      bg: "bg-blue-500/10 border-blue-500/25",
      hoverBorder: "hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]"
    },
    { 
      label: "کاربران فعال گیم‌هاب", 
      value: usersCount, 
      icon: Users, 
      color: "text-rose-500",
      bg: "bg-rose-500/10 border-rose-500/25",
      hoverBorder: "hover:border-rose-500/50 hover:shadow-[0_0_30px_rgba(244,63,94,0.2)]"
    },
    { 
      label: "میانگین نمرات بازی‌ها", 
      value: averageScore, 
      icon: Star, 
      color: "text-amber-500",
      bg: "bg-amber-500/10 border-amber-500/25",
      hoverBorder: "hover:border-amber-500/50 hover:shadow-[0_0_30px_rgba(245,158,11,0.2)]"
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
      {dynamicStats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className={`bg-slate-900/60 border border-slate-800/90 backdrop-blur-md rounded-2xl p-5 text-center transition-all duration-300 group shadow-lg ${stat.hoverBorder} hover:bg-slate-800/70`}
          >
            <div className={`w-12 h-12 mx-auto mb-3 rounded-xl ${stat.bg} border flex items-center justify-center ${stat.color} group-hover:scale-110 transition-all shadow-inner`}>
              <Icon className="w-6 h-6" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white mb-1 tracking-tight font-mono">
              {stat.value}
            </div>
            <div className="text-xs sm:text-sm text-slate-400 font-medium group-hover:text-slate-300 transition-colors">
              {stat.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

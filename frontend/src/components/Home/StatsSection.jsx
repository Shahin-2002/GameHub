import { STATS } from "./homeData";

export default function StatsSection() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
      {STATS.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className="bg-gray-900/40 border border-gray-800/80 backdrop-blur-sm rounded-2xl p-5 text-center hover:border-green-500/30 transition-all duration-300 group"
          >
            <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 group-hover:scale-110 group-hover:bg-green-500/20 transition-all">
              <Icon className="w-6 h-6" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white mb-1 tracking-tight">
              {stat.value}
            </div>
            <div className="text-xs sm:text-sm text-gray-400 font-medium">
              {stat.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

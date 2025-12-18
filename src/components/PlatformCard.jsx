import React from "react";
import { Target, Trophy, Award, Zap, ChevronRight, Star } from "lucide-react";

const LOGOS = {
  leetcode: "https://cdn.simpleicons.org/leetcode/FFA116",
  codeforces: "https://cdn.simpleicons.org/codeforces/1F8ACB",
  github: "https://cdn.simpleicons.org/github/white",
  codechef: "https://cdn.simpleicons.org/codechef/5B4638",
};

export const PlatformDetailCard = ({ type, data, view = "solo" }) => {
  if (!data) return null;
  const isSolo = view === "solo";

  const getRankColor = (rating) => {
    if (rating >= 2400) return "from-red-600 to-red-400 shadow-red-500/20";
    if (rating >= 1900)
      return "from-purple-600 to-purple-400 shadow-purple-500/20";
    if (rating >= 1600) return "from-blue-600 to-blue-400 shadow-blue-500/20";
    return "from-slate-700 to-slate-500 shadow-slate-500/10";
  };

  if (type === "leetcode") {
    return (
      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 hover:bg-white/[0.05] transition-all duration-500 shadow-2xl">
        <div className="flex justify-between items-start mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-500/10 rounded-2xl border border-yellow-500/20">
              <img src={LOGOS.leetcode} className="w-6 h-6" alt="LC" />
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight text-white uppercase italic">
                LeetCode
              </h3>
              <p className="text-[9px] text-yellow-500 font-bold uppercase tracking-[0.2em]">
                Data Scientist of Logic
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-black text-white leading-none">
              {data.totalSolved}
            </p>
            <p className="text-[9px] text-slate-500 font-bold uppercase mt-1">
              Total Solved
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {["easy", "medium", "hard"].map((diff) => (
            <div key={diff} className="group/bar">
              <div className="flex justify-between text-[10px] font-black uppercase mb-2 tracking-widest text-slate-400 group-hover/bar:text-white transition-colors">
                <span>{diff}</span>
                <span>
                  {data[`${diff}Solved`]} /{" "}
                  {data[`total${diff.charAt(0).toUpperCase() + diff.slice(1)}`]}
                </span>
              </div>
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/5">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${
                    diff === "easy"
                      ? "bg-emerald-500 shadow-[0_0_10px_#10b981]"
                      : diff === "medium"
                      ? "bg-yellow-500 shadow-[0_0_10px_#f59e0b]"
                      : "bg-red-500 shadow-[0_0_10px_#ef4444]"
                  }`}
                  style={{
                    width: `${
                      (data[`${diff}Solved`] /
                        data[
                          `total${diff.charAt(0).toUpperCase() + diff.slice(1)}`
                        ]) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {isSolo && (
          <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-2 gap-3">
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all">
              <p className="text-[8px] font-black text-slate-500 uppercase mb-1">
                Global Rank
              </p>
              <p className="text-lg font-black text-blue-400 flex items-center gap-1">
                #{data.ranking} <ChevronRight size={12} />
              </p>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-all">
              <p className="text-[8px] font-black text-slate-500 uppercase mb-1">
                Acceptance
              </p>
              <p className="text-lg font-black text-emerald-400">
                {data.acceptanceRate}%
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (type === "codeforces") {
    return (
      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group">
        <div
          className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${getRankColor(
            data.rating
          )} opacity-5 blur-3xl`}
        />

        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20">
              <img src={LOGOS.codeforces} className="w-6 h-6" alt="CF" />
            </div>
            <h3 className="text-lg font-black uppercase italic tracking-tighter text-white">
              Codeforces
            </h3>
          </div>
          <div className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black text-blue-400 uppercase tracking-widest">
            {data.rank || "Unrated"}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5 hover:bg-white/10 transition-all">
            <p className="text-[9px] text-slate-500 font-black uppercase mb-2">
              Current Rating
            </p>
            <p className="text-4xl font-black text-white tabular-nums">
              {data.rating || "0"}
            </p>
          </div>
          <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5 hover:bg-white/10 transition-all">
            <p className="text-[9px] text-slate-500 font-black uppercase mb-2">
              Max Rating
            </p>
            <p className="text-4xl font-black text-slate-500 tabular-nums">
              {data.maxRating || "0"}
            </p>
          </div>
        </div>
      </div>
    );
  }
};

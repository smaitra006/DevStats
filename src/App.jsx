import React, { useState } from "react";
import { getSingleProfile } from "./api/devApi";
import { PlatformDetailCard } from "./components/PlatformCard";
import HandleModal from "./components/HandleModal";
import {
  Loader2,
  PlusCircle,
  LayoutGrid,
  Users,
  MapPin,
  ExternalLink,
  Zap,
  Trophy,
  ShieldCheck,
  BarChart3,
  Star,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mode, setMode] = useState("solo"); // 'solo' or 'compare'
  const [activeSlot, setActiveSlot] = useState(1);

  // States for two separate contenders
  const [handles1, setHandles1] = useState({
    github: "",
    leetcode: "",
    codeforces: "",
    codechef: "",
  });
  const [handles2, setHandles2] = useState({
    github: "",
    leetcode: "",
    codeforces: "",
    codechef: "",
  });

  const [data1, setData1] = useState(null);
  const [data2, setData2] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFetch = async () => {
    setLoading(true);
    try {
      const result = await getSingleProfile(
        activeSlot === 1 ? handles1 : handles2
      );
      if (activeSlot === 1) setData1(result);
      else setData2(result);
    } catch (error) {
      console.error("Aggregation Failed:", error);
    } finally {
      setLoading(false);
      setIsModalOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030509] text-slate-100 pb-20 selection:bg-blue-500/30 overflow-x-hidden">
      {/* Dynamic Background Glows */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-blue-600/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px] bg-purple-600/5 blur-[120px] rounded-full" />
      </div>

      {/* Modern Navigation Bar */}
      <nav className="max-w-7xl mx-auto px-8 py-10 flex flex-col md:flex-row justify-between items-center gap-8 relative z-50 border-b border-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-4 group cursor-default">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-3 rounded-2xl shadow-2xl shadow-blue-500/20 rotate-6 group-hover:rotate-0 transition-all duration-500">
            <ShieldCheck size={28} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tighter uppercase italic leading-none">
              DEVSTATS<span className="text-blue-500">.ELITE</span>
            </h1>
            <p className="text-[9px] font-black text-slate-500 tracking-[0.4em] uppercase mt-2">
              v4.0 Professional Aggregator
            </p>
          </div>
        </div>

        {/* View Switcher */}
        <div className="flex bg-white/5 p-1.5 rounded-[1.5rem] border border-white/10 backdrop-blur-xl shadow-inner">
          <button
            onClick={() => setMode("solo")}
            className={`flex items-center gap-2 px-8 py-3 rounded-xl text-[10px] font-black tracking-widest transition-all ${
              mode === "solo"
                ? "bg-white text-black shadow-xl"
                : "text-slate-500 hover:text-white"
            }`}
          >
            <LayoutGrid size={14} /> SOLO DEPTH
          </button>
          <button
            onClick={() => setMode("compare")}
            className={`flex items-center gap-2 px-8 py-3 rounded-xl text-[10px] font-black tracking-widest transition-all ${
              mode === "compare"
                ? "bg-white text-black shadow-xl"
                : "text-slate-500 hover:text-white"
            }`}
          >
            <Users size={14} /> VS BATTLE
          </button>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => {
              setActiveSlot(1);
              setIsModalOpen(true);
            }}
            className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg"
          >
            {data1 ? "SYNC P1" : "SET P1"}
          </button>
          {mode === "compare" && (
            <button
              onClick={() => {
                setActiveSlot(2);
                setIsModalOpen(true);
              }}
              className="bg-purple-600 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-purple-500 transition-all shadow-lg"
            >
              {data2 ? "SYNC P2" : "SET P2"}
            </button>
          )}
        </div>
      </nav>

      {/* Content Rendering */}
      <main className="max-w-7xl mx-auto px-8 mt-16 relative z-10">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-48"
            >
              <Loader2 className="animate-spin text-blue-600 mb-6" size={64} />
              <p className="text-slate-500 font-black uppercase tracking-[0.5em] text-[10px]">
                Encrypting Platform Metrics
              </p>
            </motion.div>
          ) : mode === "solo" ? (
            <motion.div
              key="solo"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              {/* Solo View Left Side */}
              <div className="lg:col-span-4">
                {data1 ? (
                  <SoloProfileBio data={data1} />
                ) : (
                  <EmptyState text="Awaiting Solo Identity" />
                )}
              </div>

              {/* Solo View Right Side (Detailed) */}
              <div className="lg:col-span-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <PlatformDetailCard
                    type="leetcode"
                    data={data1?.leetcode}
                    view="solo"
                  />
                  <PlatformDetailCard
                    type="codeforces"
                    data={data1?.codeforces}
                    view="solo"
                  />
                </div>
                {data1?.codechef && <CodeChefRow data={data1.codechef} />}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="compare"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10"
            >
              <ComparisonSection data={data1} slot={1} color="blue" />
              <ComparisonSection data={data2} slot={2} color="purple" />

              {/* Comparison Scoreboard */}
              {data1 && data2 && (
                <div className="lg:col-span-2 mt-4 bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 flex justify-around items-center backdrop-blur-xl">
                  <ScoreBox
                    label="LeetCode King"
                    winner={
                      data1.leetcode?.totalSolved > data2.leetcode?.totalSolved
                        ? "P1"
                        : "P2"
                    }
                  />
                  <div className="w-[1px] h-12 bg-white/10" />
                  <ScoreBox
                    label="CF Rating Win"
                    winner={
                      data1.codeforces?.rating > data2.codeforces?.rating
                        ? "P1"
                        : "P2"
                    }
                  />
                  <div className="w-[1px] h-12 bg-white/10" />
                  <ScoreBox
                    label="GH Repository Lead"
                    winner={
                      data1.github?.public_repos > data2.github?.public_repos
                        ? "P1"
                        : "P2"
                    }
                  />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <HandleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        handles={activeSlot === 1 ? handles1 : handles2}
        setHandles={activeSlot === 1 ? setHandles1 : setHandles2}
        onFetch={handleFetch}
      />
    </div>
  );
}

// --- SUB-COMPONENTS ---

function SoloProfileBio({ data }) {
  return (
    <div className="bg-white/[0.02] border border-white/10 p-10 rounded-[3.5rem] backdrop-blur-3xl sticky top-10 shadow-2xl">
      <img
        src={data.github?.avatar_url}
        className="w-32 h-32 rounded-[2.5rem] mb-8 ring-8 ring-black/50 shadow-blue-500/10 shadow-2xl"
        alt="pfp"
      />
      <h2 className="text-4xl font-black mb-2 tracking-tighter">
        {data.github?.name || data.github?.login}
      </h2>
      <p className="text-blue-500 font-bold mb-8 flex items-center gap-2 tracking-tight">
        @{data.github?.login} <ExternalLink size={14} />
      </p>

      <div className="space-y-4">
        <div className="bg-black/40 p-6 rounded-[2rem] border border-white/5 flex justify-between items-center group hover:border-white/20 transition-all">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
            Public Repos
          </p>
          <p className="text-3xl font-black tabular-nums group-hover:text-blue-500 transition-colors">
            {data.github?.public_repos}
          </p>
        </div>
        <div className="bg-black/40 p-6 rounded-[2rem] border border-white/5 flex justify-between items-center group hover:border-white/20 transition-all">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
            Followers
          </p>
          <p className="text-3xl font-black tabular-nums group-hover:text-purple-500 transition-colors">
            {data.github?.followers}
          </p>
        </div>
        <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-6 ml-2">
          <MapPin size={14} className="text-blue-500" />{" "}
          {data.github?.location || "Global/Remote"}
        </div>
      </div>
    </div>
  );
}

function CodeChefRow({ data }) {
  return (
    <div className="bg-gradient-to-r from-orange-600/10 via-white/[0.02] to-transparent border border-orange-500/20 p-10 rounded-[3rem] flex flex-col md:flex-row justify-between items-center group hover:border-orange-500/40 transition-all">
      <div className="flex items-center gap-8">
        <div className="bg-orange-600 p-5 rounded-3xl shadow-2xl shadow-orange-600/20 group-hover:scale-110 transition-transform">
          <Zap className="text-white fill-white" size={40} />
        </div>
        <div>
          <h4 className="text-2xl font-black text-white italic">
            CodeChef Mastery
          </h4>
          <div className="flex gap-2 mt-2">
            <span className="text-[9px] font-black px-4 py-1.5 bg-orange-500/20 text-orange-400 rounded-full uppercase tracking-widest border border-orange-500/10">
              {data.stars || "Unrated Star"}
            </span>
            <span className="text-[9px] font-black px-4 py-1.5 bg-slate-800 text-slate-400 rounded-full uppercase tracking-widest">
              Rank: {data.globalRank || "---"}
            </span>
          </div>
        </div>
      </div>
      <div className="text-right mt-6 md:mt-0">
        <p className="text-6xl font-black text-white tabular-nums tracking-tighter">
          {data.rating || "---"}
        </p>
        <p className="text-[10px] font-black text-orange-500 uppercase tracking-[0.3em] mt-2">
          Competency Rating
        </p>
      </div>
    </div>
  );
}

function ComparisonSection({ data, slot, color }) {
  return (
    <div
      className={`bg-white/[0.02] border border-white/10 p-8 rounded-[3.5rem] relative overflow-hidden transition-all duration-700 ${
        data ? `hover:border-${color}-500/30` : ""
      }`}
    >
      {!data ? (
        <div className="h-[500px] flex flex-col items-center justify-center text-slate-800">
          <Users size={48} className="mb-4 opacity-10" />
          <p className="font-black uppercase tracking-[0.4em] text-[10px]">
            Slot {slot} Awaiting Data
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="flex items-center gap-6 mb-4">
            <img
              src={data.github?.avatar_url}
              className={`w-20 h-20 rounded-3xl border-4 ${
                slot === 1 ? "border-blue-500" : "border-purple-500"
              } shadow-2xl`}
              alt="pfp"
            />
            <div>
              <h2 className="text-3xl font-black tracking-tight">
                {data.github?.name || data.github?.login}
              </h2>
              <p
                className={`text-${
                  slot === 1 ? "blue" : "purple"
                }-500 font-bold uppercase text-[10px] tracking-widest`}
              >
                Contender {slot}
              </p>
            </div>
          </div>
          <PlatformDetailCard
            type="leetcode"
            data={data.leetcode}
            view="compare"
          />
          <PlatformDetailCard
            type="codeforces"
            data={data.codeforces}
            view="compare"
          />
        </div>
      )}
    </div>
  );
}

function ScoreBox({ label, winner }) {
  return (
    <div className="text-center px-6">
      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">
        {label}
      </p>
      <p
        className={`text-xl font-black italic ${
          winner === "P1" ? "text-blue-500" : "text-purple-500"
        }`}
      >
        PLAYER {winner === "P1" ? "01" : "02"}
      </p>
    </div>
  );
}

function EmptyState({ text }) {
  return (
    <div className="h-full min-h-[400px] border-2 border-dashed border-white/5 rounded-[3.5rem] flex flex-col items-center justify-center text-slate-800 transition-colors group">
      <BarChart3
        size={48}
        className="mb-4 opacity-10 group-hover:opacity-20 transition-all"
      />
      <p className="font-black uppercase tracking-[0.4em] text-[10px]">
        {text}
      </p>
    </div>
  );
}

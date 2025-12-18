import React from "react";
import { X, Github, Code2, Trophy, Zap, AtSign } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const HandleModal = ({ isOpen, onClose, handles, setHandles, onFetch }) => {
  const platforms = [
    { id: "github", label: "GitHub", icon: Github, color: "text-white" },
    {
      id: "leetcode",
      label: "LeetCode",
      icon: Code2,
      color: "text-yellow-500",
    },
    {
      id: "codeforces",
      label: "Codeforces",
      icon: Trophy,
      color: "text-red-500",
    },
    { id: "codechef", label: "CodeChef", icon: Zap, color: "text-orange-500" },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Modal Content */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500" />

        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-black tracking-tight">
              IDENTITY CONFIG
            </h2>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
              Connect your ecosystem
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {platforms.map((p) => (
            <div key={p.id} className="space-y-2">
              <div className="flex items-center gap-2 ml-1">
                <p.icon size={14} className={p.color} />
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                  {p.label}
                </label>
              </div>
              <div className="relative">
                <AtSign
                  className="absolute left-3 top-3.5 text-slate-600"
                  size={14}
                />
                <input
                  className="w-full bg-slate-950 border border-slate-800 p-3 pl-9 rounded-xl outline-none focus:border-blue-500/50 transition-all text-sm font-medium"
                  placeholder={`Handle...`}
                  value={handles[p.id]}
                  onChange={(e) =>
                    setHandles({ ...handles, [p.id]: e.target.value })
                  }
                />
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => {
            onFetch();
            onClose();
          }}
          className="w-full bg-white text-black hover:bg-blue-500 hover:text-white py-4 rounded-2xl font-black transition-all shadow-xl active:scale-[0.98]"
        >
          ANALYZE PROFILES
        </button>
      </motion.div>
    </div>
  );
};

export default HandleModal;

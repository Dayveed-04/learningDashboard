"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";

interface HeroTileProps {
  name: string;
  streak: number;
}

export default function HeroTile({ name, streak }: HeroTileProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[#141414] border border-white/5 rounded-xl p-6"
    >
      {/* Label */}
      <p className="text-xs text-gray-600 uppercase tracking-widest mb-2">
        Welcome back
      </p>

      {/* Greeting */}
      <h1 className="text-2xl font-medium text-white mb-1">
        Good morning, {name} 👋
      </h1>

      {/* Subtitle */}
      <p className="text-sm text-gray-500 mb-4">
        You have courses in progress. Keep it up!
      </p>

      {/* Streak Badge */}
      <div className="flex items-center gap-2 w-fit bg-amber-950/40 border border-amber-900/30 rounded-full px-4 py-1.5">
        <Flame size={14} className="text-amber-400" />
        <span className="text-amber-400 text-xs font-medium">
          {streak} day streak
        </span>
      </div>
    </motion.article>
  );
}

"use client";

import { motion } from "framer-motion";

const activityData = [
  true,
  false,
  true,
  true,
  false,
  true,
  false,
  true,
  true,
  false,
  true,
  false,
  true,
  true,
  false,
  true,
  true,
  false,
  true,
  false,
  true,
  true,
  false,
  true,
  false,
  true,
  true,
  false,
  false,
  true,
  false,
  true,
  true,
  false,
  true,
  true,
  true,
  false,
  false,
  true,
  false,
  true,
  false,
  true,
  true,
  true,
  false,
  true,
  false,
];

const weeklyData = [
  { day: "Mon", hours: 3 },
  { day: "Tue", hours: 5 },
  { day: "Wed", hours: 2 },
  { day: "Thu", hours: 6 },
  { day: "Fri", hours: 4 },
  { day: "Sat", hours: 1 },
  { day: "Sun", hours: 3 },
];

const maxHours = Math.max(...weeklyData.map((d) => d.hours));

export default function ActivityTile() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      whileHover={{
        scale: 1.01,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      className="bg-[#141414] border border-white/5 rounded-xl p-5 flex flex-col gap-4 h-full"
    >
      {/* Label */}
      <p className="text-xs text-gray-600 uppercase tracking-widest">
        Activity
      </p>

      {/* Contribution dot grid */}
      <div className="flex flex-col gap-2">
        <p className="text-xs text-gray-600">Last 7 weeks</p>
        <div className="grid grid-cols-7 gap-1 max-w-[200px]">
          {activityData.map((active, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.01 }}
              className={`w-5 h-5 rounded-sm ${
                active ? "bg-violet-600/70" : "bg-white/5"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/5" />

      {/* Weekly bar chart */}
      <div className="flex flex-col gap-2">
        <p className="text-xs text-gray-600">Weekly hours</p>
        {weeklyData.map(({ day, hours }, index) => (
          <div key={day} className="flex items-center gap-3">
            <span className="text-xs text-gray-600 w-6">{day}</span>
            <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-violet-600 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(hours / maxHours) * 100}%` }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
              />
            </div>
            <span className="text-xs text-gray-600 w-3">{hours}</span>
          </div>
        ))}
      </div>
    </motion.article>
  );
}

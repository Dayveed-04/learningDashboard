"use client";

import { motion } from "framer-motion";
import { Code, FileCode, Layers, Database, BookOpen, Search, LayoutDashboard, Sparkles } from "lucide-react";
import { Course } from "@/types";

const iconMap: Record<string, React.ElementType> = {
  Code,
  FileCode,
  Layers,
  Database,
  BookOpen,
  Search,
  LayoutDashboard,
  Sparkles,
};

interface CourseTileProps {
  course: Course;
  index: number; // used for staggered animation
}

export default function CourseTile({ course, index }: CourseTileProps) {
  const Icon = iconMap[course.icon_name] || BookOpen;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1, // each card staggers 100ms after the previous
      }}
      whileHover={{
        scale: 1.02,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      className="bg-[#141414] border border-white/5 rounded-xl p-5 flex flex-col gap-4 cursor-pointer hover:border-violet-500/20"
    >
      {/* Icon */}
      <div className="w-9 h-9 bg-[#1e1e2e] rounded-lg flex items-center justify-center">
        <Icon size={18} className="text-violet-400" />
      </div>

      {/* Title */}
      <h3 className="text-sm font-medium text-gray-200 leading-snug">
        {course.title}
      </h3>

      {/* Progress Bar */}
      <div className="flex flex-col gap-1.5">
        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-600 to-violet-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${course.progress}%` }}
            transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
          />
        </div>
        <p className="text-xs text-gray-600">{course.progress}% complete</p>
      </div>
    </motion.article>
  );
}

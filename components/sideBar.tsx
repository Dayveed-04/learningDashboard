"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Settings,
  User,
  GraduationCap,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Courses", icon: BookOpen },
  { label: "Analytics", icon: BarChart2 },
  { label: "Settings", icon: Settings },
];

export default function SideBar() {
  const [active, setActive] = useState("Dashboard");

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <nav className="hidden md:flex h-screen bg-[#141414] border-r border-white/5 flex-col px-3 py-5 flex-shrink-0 w-[200px]">
        {/* Logo */}
        <div className="flex items-center gap-2 px-3 mb-6">
          <GraduationCap size={20} className="text-violet-400 flex-shrink-0" />
          <span className="text-white font-medium text-base">LearnOS</span>
        </div>

        {/* Nav Items */}
        <div className="flex flex-col gap-1">
          {navItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => setActive(label)}
              className="relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors duration-200 w-full text-left"
              title={label}
            >
              {/* Animated background highlight */}
              {active === label && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 bg-[#1e1e2e] rounded-lg"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />
              )}

              {/* Icon */}
              <span
                className={`relative z-10 ${active === label ? "text-violet-400" : "text-gray-500"}`}
              >
                <Icon size={16} />
              </span>

              {/* Label */}
              <span
                className={`relative z-10 text-sm ${active === label ? "text-violet-400" : "text-gray-500"}`}
              >
                {label}
              </span>
            </button>
          ))}
        </div>

        {/* Profile */}
        <div className="mt-auto">
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-colors duration-200 w-full text-left">
            <User size={16} />
            <span>Profile</span>
          </button>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#141414] border-t border-white/5 flex items-center justify-around px-4 py-3 z-50">
        {navItems.map(({ label, icon: Icon }) => (
          <button
            key={label}
            onClick={() => setActive(label)}
            className="relative flex flex-col items-center gap-1 px-3 py-1 rounded-lg"
          >
            {/* Animated highlight for mobile */}
            {active === label && (
              <motion.div
                layoutId="activeNavMobile"
                className="absolute inset-0 bg-[#1e1e2e] rounded-lg"
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                }}
              />
            )}
            <span
              className={`relative z-10 transition-colors duration-200 ${active === label ? "text-violet-400" : "text-gray-500"}`}
            >
              <Icon size={20} />
            </span>
            <span
              className={`relative z-10 text-[10px] transition-colors duration-200 ${active === label ? "text-violet-400" : "text-gray-500"}`}
            >
              {label}
            </span>
          </button>
        ))}

        <button className="flex flex-col items-center gap-1 text-gray-500 px-3 py-1">
          <User size={20} />
          <span className="text-[10px]">Profile</span>
        </button>
      </nav>
    </>
  );
}

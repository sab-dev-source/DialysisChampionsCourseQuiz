"use client";

import { useAuth } from "@/lib/auth-context";
import { motion } from "motion/react";
import { spring } from "@/lib/motion-config";

export function GamifiedBar() {
  const auth = useAuth();
  const user = auth?.user;

  if (!user?.isAuthenticated) return null;

  const level = user.level || 1;
  const currentXP = user.xp || 0;
  const nextLevelXP = level * 100;
  const progressPercent = Math.min(100, Math.max(0, (currentXP / nextLevelXP) * 100));
  
  const name = user.userName || "Clinician";
  const initials = name.charAt(0).toUpperCase();
  const streakDays = user.streakDays || 0;
  const track = user.unlockedTrack;

  const getLevelTitle = (lvl: number) => {
    switch (lvl) {
      case 1: return "Dialysis Apprentice";
      case 2: return "Dialysis Trainee";
      case 3: return "Dialysis Specialist";
      case 4: return "Senior Clinician";
      case 5: return "Clinical Expert";
      default: return "Nephrology Master";
    }
  };

  return (
    <div className="border-b border-white/10 bg-gradient-to-r from-[#060d1a] via-[#0a1628] to-[#060d1a] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        
        {/* Left side: User identity */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground shadow-sm">
            {initials}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">{name}</span>
            <span className="text-xs text-white/70">
              Level {level} &middot; {getLevelTitle(level)}
            </span>
          </div>
        </div>

        {/* Center: XP Progress Bar */}
        <div className="hidden flex-1 max-w-md sm:block">
          <div className="mb-1.5 flex justify-between text-[11px] font-medium uppercase tracking-wider">
            <span className="text-white/60">Progress</span>
            <span className="text-white/90">
              {currentXP} / {nextLevelXP} XP
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-black/40 shadow-inner">
            <motion.div
              className="h-full rounded-full bg-emerald-500"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={spring.gentle}
            />
          </div>
        </div>

        {/* Right side: Badges */}
        <div className="flex shrink-0 items-center gap-2.5">
          {streakDays > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-400 border border-amber-500/20">
              ⚡ {streakDays} day streak
            </span>
          )}
          {track && (
            <span className="inline-flex items-center rounded-full bg-teal-500/10 px-2.5 py-1 text-[11px] font-semibold text-teal-400 border border-teal-500/20">
              {track}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

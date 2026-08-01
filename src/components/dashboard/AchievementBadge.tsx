export interface AchievementBadgeProps {
  id: string;
}

export function AchievementBadge({ id }: AchievementBadgeProps) {
  const achievements: Record<string, string> = {
    early_adopter: "🚀 Early Adopter",
    first_quiz: "✅ First Quiz",
    perfect_score: "💎 Perfect Score",
    streak_5: "🔥 5-Day Streak",
    course_complete: "🏆 Course Complete",
  };

  const label = achievements[id];
  if (!label) return null;

  return (
    <span className="inline-flex items-center rounded-full bg-[#1a150b] px-2.5 py-1 text-xs font-medium text-amber-400 border border-amber-900/50 shadow-sm">
      {label}
    </span>
  );
}

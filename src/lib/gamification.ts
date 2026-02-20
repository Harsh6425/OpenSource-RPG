// ============================================
// GAMIFICATION ENGINE — Core XP, Level & Streak Logic
// ============================================

// --- Point System ---
export const POINT_VALUES = {
  easy: 10,
  medium: 20,
  hard: 30,
  documentation: 5,
  code_review: 5,
  first_contribution: 50,
  sponsor_task_min: 50,
  sponsor_task_max: 100,
};

// --- Level Thresholds ---
export const LEVELS = [
  { level: 1, name: "Newbie", minXp: 0, maxXp: 100, color: "#9CA3AF" },
  { level: 2, name: "Contributor", minXp: 100, maxXp: 300, color: "#60A5FA" },
  { level: 3, name: "Developer", minXp: 300, maxXp: 600, color: "#34D399" },
  { level: 4, name: "Maintainer", minXp: 600, maxXp: 1000, color: "#A78BFA" },
  { level: 5, name: "Core Team", minXp: 1000, maxXp: 1500, color: "#F59E0B" },
  { level: 6, name: "Open Source Legend", minXp: 1500, maxXp: Infinity, color: "#EF4444" },
];

// --- Streak Multipliers ---
export const STREAK_MULTIPLIERS = [
  { days: 30, multiplier: 2.0 },
  { days: 14, multiplier: 1.5 },
  { days: 7, multiplier: 1.2 },
  { days: 0, multiplier: 1.0 },
];

// --- Badge Definitions ---
export const BADGE_DEFINITIONS = [
  {
    name: "First Commit",
    description: "Made your first contribution",
    icon: "🌱",
    requirementType: "contributions",
    requirementValue: 1,
    rarity: "common",
  },
  {
    name: "Streak Master",
    description: "Maintained a 7-day streak",
    icon: "🔥",
    requirementType: "streak",
    requirementValue: 7,
    rarity: "rare",
  },
  {
    name: "Bug Hunter",
    description: "Fixed 5 bugs",
    icon: "🐛",
    requirementType: "bug_fixes",
    requirementValue: 5,
    rarity: "rare",
  },
  {
    name: "Docs Hero",
    description: "Made 10 documentation contributions",
    icon: "📚",
    requirementType: "documentation",
    requirementValue: 10,
    rarity: "rare",
  },
  {
    name: "Star Contributor",
    description: "Reached top 10 on the leaderboard",
    icon: "⭐",
    requirementType: "leaderboard_rank",
    requirementValue: 10,
    rarity: "epic",
  },
  {
    name: "Speed Demon",
    description: "Had a PR merged within 24 hours",
    icon: "🚀",
    requirementType: "fast_merge",
    requirementValue: 1,
    rarity: "rare",
  },
  {
    name: "Precision",
    description: "First PR accepted without review changes",
    icon: "🎯",
    requirementType: "clean_merge",
    requirementValue: 1,
    rarity: "epic",
  },
  {
    name: "Team Player",
    description: "Reviewed 10 PRs from others",
    icon: "🤝",
    requirementType: "reviews",
    requirementValue: 10,
    rarity: "rare",
  },
  {
    name: "Champion",
    description: "Won a season",
    icon: "🏆",
    requirementType: "season_winner",
    requirementValue: 1,
    rarity: "legendary",
  },
  {
    name: "Polyglot",
    description: "Contributed to 3+ different tech stacks",
    icon: "💎",
    requirementType: "tech_stacks",
    requirementValue: 3,
    rarity: "epic",
  },
  {
    name: "Unstoppable",
    description: "Maintained a 30-day streak",
    icon: "⚡",
    requirementType: "streak",
    requirementValue: 30,
    rarity: "legendary",
  },
  {
    name: "Centurion",
    description: "Earned 1000+ XP",
    icon: "🛡️",
    requirementType: "xp_total",
    requirementValue: 1000,
    rarity: "epic",
  },
];

// --- Helper Functions ---

export function getLevelInfo(xp: number) {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXp) {
      return LEVELS[i];
    }
  }
  return LEVELS[0];
}

export function getLevelProgress(xp: number): number {
  const level = getLevelInfo(xp);
  if (level.maxXp === Infinity) return 100;
  const range = level.maxXp - level.minXp;
  const progress = xp - level.minXp;
  return Math.min(Math.round((progress / range) * 100), 100);
}

export function getStreakMultiplier(streakDays: number): number {
  for (const { days, multiplier } of STREAK_MULTIPLIERS) {
    if (streakDays >= days) return multiplier;
  }
  return 1.0;
}

export function calculateXp(
  basePoints: number,
  streakDays: number,
  seasonMultiplier: number = 1.0
): number {
  const streakMult = getStreakMultiplier(streakDays);
  return Math.round(basePoints * streakMult * seasonMultiplier);
}

export function getNextLevelXp(xp: number): number {
  const level = getLevelInfo(xp);
  if (level.maxXp === Infinity) return xp;
  return level.maxXp;
}

export function getRarityColor(rarity: string): string {
  switch (rarity) {
    case "common": return "#9CA3AF";
    case "rare": return "#60A5FA";
    case "epic": return "#A78BFA";
    case "legendary": return "#F59E0B";
    default: return "#9CA3AF";
  }
}

"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Flame,
  Trophy,
  TrendingUp,
  Star,
  GitPullRequest,
  Calendar,
  ArrowUpRight,
  Sparkles,
  Shield,
  Target,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { getLevelInfo, getLevelProgress, LEVELS } from "@/lib/gamification";

// Mock user data for demo
const mockUser = {
  name: "Alex Developer",
  username: "alexdev",
  avatar: "",
  totalXp: 720,
  level: 4,
  currentStreak: 12,
  longestStreak: 18,
  rank: 7,
  contributions: 34,
  badges: 6,
};

const recentActivity = [
  { type: "pr_merge", title: "Fix responsive layout on dashboard", project: "opensource-rpg", xp: 20, time: "2h ago", icon: GitPullRequest },
  { type: "badge", title: 'Unlocked "Bug Hunter" badge', project: "", xp: 0, time: "5h ago", icon: Shield },
  { type: "pr_merge", title: "Add API rate limiting middleware", project: "api-gateway", xp: 30, time: "1d ago", icon: GitPullRequest },
  { type: "streak", title: "12-day streak! 1.5x multiplier active", project: "", xp: 0, time: "1d ago", icon: Flame },
  { type: "pr_merge", title: "Write unit tests for auth module", project: "opensource-rpg", xp: 20, time: "2d ago", icon: GitPullRequest },
  { type: "review", title: "Reviewed PR #42: Add dark mode toggle", project: "ui-toolkit", xp: 5, time: "3d ago", icon: Star },
];

const suggestedQuests = [
  { title: "Build contribution heatmap component", difficulty: "medium", points: 20, project: "opensource-rpg", tech: "React, D3.js" },
  { title: "Write API documentation", difficulty: "easy", points: 10, project: "opensource-rpg", tech: "Markdown" },
  { title: "Implement real-time leaderboard", difficulty: "hard", points: 30, project: "opensource-rpg", tech: "WebSocket" },
];

// Generate heatmap data for last 12 weeks
function generateHeatmapData() {
  const weeks = 16;
  const data: number[][] = [];
  for (let w = 0; w < weeks; w++) {
    const week: number[] = [];
    for (let d = 0; d < 7; d++) {
      week.push(Math.random() > 0.35 ? Math.floor(Math.random() * 4) + 1 : 0);
    }
    data.push(week);
  }
  return data;
}

const heatmapData = generateHeatmapData();

function getHeatmapColor(value: number): string {
  if (value === 0) return "rgba(139, 92, 246, 0.06)";
  if (value === 1) return "rgba(139, 92, 246, 0.2)";
  if (value === 2) return "rgba(139, 92, 246, 0.4)";
  if (value === 3) return "rgba(139, 92, 246, 0.6)";
  return "rgba(139, 92, 246, 0.85)";
}

export default function DashboardPage() {
  const levelInfo = getLevelInfo(mockUser.totalXp);
  const progress = getLevelProgress(mockUser.totalXp);
  const nextLevel = LEVELS.find((l) => l.level === levelInfo.level + 1);

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: 32 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 8 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "linear-gradient(135deg, var(--purple-primary), var(--purple-dark))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 800,
              color: "white",
              boxShadow: "0 0 20px var(--purple-glow)",
            }}
          >
            {mockUser.name.charAt(0)}
          </div>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>
              Welcome back, <span style={{ color: "var(--purple-light)" }}>{mockUser.name}</span>
            </h1>
            <p style={{ fontSize: 14, color: "var(--text-muted)" }}>
              Keep pushing — you&apos;re on a {mockUser.currentStreak}-day streak! 🔥
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
          marginBottom: 32,
        }}
      >
        {/* XP Card */}
        <div className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div style={{ padding: "8px", borderRadius: 10, background: "rgba(139,92,246,0.12)" }}>
              <Zap size={20} style={{ color: "var(--purple-primary)" }} />
            </div>
            <span style={{ fontSize: 12, color: "var(--green-primary)", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
              <TrendingUp size={12} /> +120 this week
            </span>
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, fontFamily: "var(--font-mono)", color: "var(--purple-light)" }}>
            {mockUser.totalXp}
          </div>
          <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Total XP</div>
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, var(--purple-primary), var(--purple-light))" }} />
        </div>

        {/* Level Card */}
        <div className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div style={{ padding: "8px", borderRadius: 10, background: `${levelInfo.color}18` }}>
              <Star size={20} style={{ color: levelInfo.color }} />
            </div>
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, fontFamily: "var(--font-mono)", color: levelInfo.color }}>
            Lv. {levelInfo.level}
          </div>
          <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 12 }}>{levelInfo.name}</div>
          <div className="xp-progress" style={{ marginBottom: 6 }}>
            <motion.div
              className="xp-progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
            <span>{mockUser.totalXp} XP</span>
            <span>{nextLevel ? `${nextLevel.minXp} XP` : "MAX"}</span>
          </div>
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${levelInfo.color}, ${levelInfo.color}80)` }} />
        </div>

        {/* Streak Card */}
        <div className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div style={{ padding: "8px", borderRadius: 10, background: "rgba(245,158,11,0.12)" }}>
              <Flame size={20} style={{ color: "var(--gold-primary)" }} className="animate-fire" />
            </div>
            <span style={{ fontSize: 12, color: "var(--gold-primary)", fontWeight: 600, padding: "4px 10px", borderRadius: 6, background: "rgba(245,158,11,0.12)" }}>
              1.5x multiplier
            </span>
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, fontFamily: "var(--font-mono)", color: "var(--gold-primary)" }}>
            {mockUser.currentStreak}
          </div>
          <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Day Streak</div>
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, var(--gold-primary), var(--gold-light))" }} />
        </div>

        {/* Rank Card */}
        <div className="stat-card" style={{ position: "relative", overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div style={{ padding: "8px", borderRadius: 10, background: "rgba(16,185,129,0.12)" }}>
              <Trophy size={20} style={{ color: "var(--green-primary)" }} />
            </div>
            <span style={{ fontSize: 12, color: "var(--green-primary)", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
              <TrendingUp size={12} /> Up 3 spots
            </span>
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, fontFamily: "var(--font-mono)", color: "var(--green-primary)" }}>
            #{mockUser.rank}
          </div>
          <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Global Rank</div>
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, var(--green-primary), var(--green-light))" }} />
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 24 }}>
        {/* Left Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Contribution Heatmap */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card"
            style={{ padding: 24 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700 }}>
                <Calendar size={16} style={{ display: "inline", marginRight: 8, verticalAlign: "middle" }} />
                Contribution Activity
              </h3>
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{mockUser.contributions} total</span>
            </div>
            <div style={{ display: "flex", gap: 4, overflowX: "auto", paddingBottom: 8 }}>
              {heatmapData.map((week, wi) => (
                <div key={wi} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  {week.map((val, di) => (
                    <div
                      key={di}
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: 3,
                        background: getHeatmapColor(val),
                        transition: "all 0.2s ease",
                      }}
                      title={`${val} contributions`}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 12, justifyContent: "flex-end" }}>
              <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Less</span>
              {[0, 1, 2, 3, 4].map((v) => (
                <div key={v} style={{ width: 12, height: 12, borderRadius: 2, background: getHeatmapColor(v) }} />
              ))}
              <span style={{ fontSize: 11, color: "var(--text-muted)" }}>More</span>
            </div>
          </motion.div>

          {/* Suggested Quests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card"
            style={{ padding: 24 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700 }}>
                <Target size={16} style={{ display: "inline", marginRight: 8, verticalAlign: "middle" }} />
                Suggested Quests
              </h3>
              <Link href="/quests" style={{ fontSize: 13, color: "var(--purple-light)", textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
                View all <ChevronRight size={14} />
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {suggestedQuests.map((quest, i) => (
                <div
                  key={i}
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--border-color)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    transition: "all 0.2s ease",
                    cursor: "pointer",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{quest.title}</div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <span
                        className={`difficulty-${quest.difficulty}`}
                        style={{ padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600 }}
                      >
                        {quest.difficulty.charAt(0).toUpperCase() + quest.difficulty.slice(1)}
                      </span>
                      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{quest.tech}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 18, fontWeight: 800, fontFamily: "var(--font-mono)", color: "var(--purple-light)" }}>
                      +{quest.points}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>XP</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column — Activity Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="glass-card"
          style={{ padding: 24, height: "fit-content" }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>
            <Sparkles size={16} style={{ display: "inline", marginRight: 8, verticalAlign: "middle" }} />
            Recent Activity
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {recentActivity.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 12,
                    padding: "12px 0",
                    borderBottom: i < recentActivity.length - 1 ? "1px solid var(--border-color)" : "none",
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background:
                        item.type === "pr_merge"
                          ? "rgba(139,92,246,0.12)"
                          : item.type === "badge"
                          ? "rgba(245,158,11,0.12)"
                          : item.type === "streak"
                          ? "rgba(245,158,11,0.12)"
                          : "rgba(16,185,129,0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon
                      size={16}
                      style={{
                        color:
                          item.type === "pr_merge"
                            ? "var(--purple-primary)"
                            : item.type === "badge" || item.type === "streak"
                            ? "var(--gold-primary)"
                            : "var(--green-primary)",
                      }}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 3, lineHeight: 1.4 }}>
                      {item.title}
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      {item.project && (
                        <span style={{ fontSize: 11, color: "var(--purple-light)", fontFamily: "var(--font-mono)" }}>
                          {item.project}
                        </span>
                      )}
                      <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{item.time}</span>
                    </div>
                  </div>
                  {item.xp > 0 && (
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        fontFamily: "var(--font-mono)",
                        color: "var(--green-primary)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      +{item.xp} XP
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <Link
            href="/profile"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              marginTop: 16,
              padding: "10px",
              borderRadius: 10,
              background: "var(--bg-secondary)",
              color: "var(--text-secondary)",
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 500,
              transition: "all 0.2s ease",
            }}
          >
            View Full History <ArrowUpRight size={13} />
          </Link>
        </motion.div>
      </div>

      <style jsx global>{`
        @media (max-width: 900px) {
          .stat-card { min-width: 0 !important; }
        }
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 380px"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

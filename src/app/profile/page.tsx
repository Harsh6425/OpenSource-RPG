"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Flame,
  Trophy,
  Star,
  Calendar,
  GitPullRequest,
  Shield,
  MapPin,
  Building,
  Share2,
  Github,
} from "lucide-react";
import { getLevelInfo, getLevelProgress, LEVELS, BADGE_DEFINITIONS, getRarityColor } from "@/lib/gamification";

const mockProfile = {
  name: "Alex Developer",
  username: "alexdev",
  bio: "Full-stack developer passionate about open source. Building tools that make the world better.",
  college: "MIT",
  organization: "Apertre",
  techStack: ["TypeScript", "React", "Node.js", "Python", "PostgreSQL"],
  totalXp: 720,
  level: 4,
  currentStreak: 12,
  longestStreak: 18,
  rank: 7,
  totalContributions: 34,
  prsOpened: 28,
  prsReviewed: 15,
  joinedDate: "2025-11-15",
};

const earnedBadges = [
  { name: "First Commit", icon: "🌱", rarity: "common", earnedAt: "2025-11-16" },
  { name: "Streak Master", icon: "🔥", rarity: "rare", earnedAt: "2025-12-01" },
  { name: "Bug Hunter", icon: "🐛", rarity: "rare", earnedAt: "2026-01-05" },
  { name: "Team Player", icon: "🤝", rarity: "rare", earnedAt: "2026-01-20" },
  { name: "Speed Demon", icon: "🚀", rarity: "rare", earnedAt: "2026-02-01" },
  { name: "Centurion", icon: "🛡️", rarity: "epic", earnedAt: "2026-02-10" },
];

const contributionHistory = [
  { title: "Fix responsive layout on dashboard", project: "opensource-rpg", xp: 20, type: "pr_merge", date: "2d ago" },
  { title: "Add API rate limiting middleware", project: "api-gateway", xp: 30, type: "pr_merge", date: "3d ago" },
  { title: "Review: Add dark mode toggle", project: "ui-toolkit", xp: 5, type: "review", date: "4d ago" },
  { title: "Write unit tests for auth module", project: "opensource-rpg", xp: 20, type: "pr_merge", date: "5d ago" },
  { title: "Fix memory leak in WebSocket handler", project: "api-gateway", xp: 30, type: "pr_merge", date: "1w ago" },
  { title: "Update README with API docs", project: "opensource-rpg", xp: 5, type: "documentation", date: "1w ago" },
];

export default function ProfilePage() {
  const levelInfo = getLevelInfo(mockProfile.totalXp);
  const progress = getLevelProgress(mockProfile.totalXp);
  const nextLevel = LEVELS.find((l) => l.level === levelInfo.level + 1);

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 24px" }}>
      {/* Character Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          padding: 32,
          borderRadius: 24,
          background: "linear-gradient(135deg, rgba(22,22,31,0.95), rgba(22,22,31,0.8))",
          border: "1px solid var(--border-color)",
          position: "relative",
          overflow: "hidden",
          marginBottom: 28,
        }}
      >
        {/* Background gradient effect */}
        <div
          style={{
            position: "absolute",
            top: -80,
            right: -80,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${levelInfo.color}15 0%, transparent 70%)`,
            pointerEvents: "none",
          }}
        />

        <div style={{ display: "flex", gap: 28, alignItems: "flex-start", flexWrap: "wrap", position: "relative", zIndex: 1 }}>
          {/* Avatar */}
          <div
            style={{
              width: 100,
              height: 100,
              borderRadius: 24,
              background: `linear-gradient(135deg, ${levelInfo.color}30, ${levelInfo.color}10)`,
              border: `2px solid ${levelInfo.color}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 900,
              color: levelInfo.color,
              boxShadow: `0 0 30px ${levelInfo.color}25`,
              flexShrink: 0,
            }}
          >
            {mockProfile.name.charAt(0)}
          </div>

          {/* Info */}
          <div style={{ flex: 1, minWidth: 250 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6, flexWrap: "wrap" }}>
              <h1 style={{ fontSize: 26, fontWeight: 800 }}>{mockProfile.name}</h1>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: levelInfo.color,
                  padding: "3px 12px",
                  borderRadius: 8,
                  background: `${levelInfo.color}15`,
                  border: `1px solid ${levelInfo.color}30`,
                }}
              >
                Lv.{levelInfo.level} {levelInfo.name}
              </span>
            </div>
            <p style={{ fontSize: 14, color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: 10 }}>
              @{mockProfile.username}
            </p>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 14 }}>
              {mockProfile.bio}
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: 13, color: "var(--text-muted)" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Building size={13} /> {mockProfile.college}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <MapPin size={13} /> {mockProfile.organization}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Calendar size={13} /> Joined {new Date(mockProfile.joinedDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
              </span>
            </div>

            {/* Tech Stack */}
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 14 }}>
              {mockProfile.techStack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    padding: "3px 10px",
                    borderRadius: 6,
                    fontSize: 11,
                    fontWeight: 500,
                    background: "rgba(139, 92, 246, 0.1)",
                    color: "var(--purple-light)",
                    border: "1px solid rgba(139, 92, 246, 0.2)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            <button className="btn-secondary" style={{ padding: "8px 14px", fontSize: 13 }}>
              <Share2 size={14} /> Share
            </button>
            <a href="https://github.com/alexdev" target="_blank" className="btn-secondary" style={{ padding: "8px 14px", fontSize: 13 }}>
              <Github size={14} /> GitHub
            </a>
          </div>
        </div>

        {/* Level Progress */}
        <div style={{ marginTop: 24, position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 12, color: "var(--text-muted)" }}>
            <span>Lv.{levelInfo.level} {levelInfo.name}</span>
            <span>{nextLevel ? `${nextLevel.minXp - mockProfile.totalXp} XP to Lv.${nextLevel.level}` : "MAX LEVEL"}</span>
          </div>
          <div className="xp-progress" style={{ height: 10 }}>
            <motion.div
              className="xp-progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
              style={{ background: `linear-gradient(90deg, ${levelInfo.color}, ${levelInfo.color}80)` }}
            />
          </div>
        </div>
      </motion.div>

      {/* Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: 12,
          marginBottom: 28,
        }}
      >
        {[
          { label: "Total XP", value: mockProfile.totalXp, icon: Zap, color: "var(--purple-primary)" },
          { label: "Current Streak", value: `${mockProfile.currentStreak}d`, icon: Flame, color: "var(--gold-primary)" },
          { label: "Global Rank", value: `#${mockProfile.rank}`, icon: Trophy, color: "var(--green-primary)" },
          { label: "Contributions", value: mockProfile.totalContributions, icon: GitPullRequest, color: "var(--blue-primary)" },
          { label: "PRs Reviewed", value: mockProfile.prsReviewed, icon: Star, color: "#EC4899" },
          { label: "Badges", value: earnedBadges.length, icon: Shield, color: "var(--gold-primary)" },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="stat-card"
              style={{ textAlign: "center", padding: 18 }}
            >
              <Icon size={18} style={{ color: stat.color, marginBottom: 8 }} />
              <div style={{ fontSize: 22, fontWeight: 800, fontFamily: "var(--font-mono)", color: stat.color }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{stat.label}</div>
            </div>
          );
        })}
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card"
          style={{ padding: 24 }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
            <Shield size={16} style={{ color: "var(--gold-primary)" }} />
            Badges ({earnedBadges.length}/{BADGE_DEFINITIONS.length})
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 12 }}>
            {earnedBadges.map((badge, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                style={{
                  textAlign: "center",
                  padding: 16,
                  borderRadius: 14,
                  background: "var(--bg-secondary)",
                  border: `1px solid ${getRarityColor(badge.rarity)}25`,
                  transition: "all 0.2s ease",
                  cursor: "default",
                }}
              >
                <div style={{ fontSize: 30, marginBottom: 8 }}>{badge.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, color: getRarityColor(badge.rarity) }}>
                  {badge.name}
                </div>
                <div style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "capitalize" }}>
                  {badge.rarity}
                </div>
              </motion.div>
            ))}
            {/* Locked badges preview */}
            {BADGE_DEFINITIONS.slice(earnedBadges.length, earnedBadges.length + 3).map((badge, i) => (
              <div
                key={`locked-${i}`}
                style={{
                  textAlign: "center",
                  padding: 16,
                  borderRadius: 14,
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-color)",
                  opacity: 0.4,
                }}
              >
                <div style={{ fontSize: 30, marginBottom: 8, filter: "grayscale(1)" }}>{badge.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, color: "var(--text-muted)" }}>
                  {badge.name}
                </div>
                <div style={{ fontSize: 10, color: "var(--text-muted)" }}>🔒 Locked</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contribution History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="glass-card"
          style={{ padding: 24 }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
            <GitPullRequest size={16} style={{ color: "var(--purple-light)" }} />
            Recent Contributions
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {contributionHistory.map((contrib, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 0",
                  borderBottom: i < contributionHistory.length - 1 ? "1px solid var(--border-color)" : "none",
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4, lineHeight: 1.4 }}>{contrib.title}</div>
                  <div style={{ display: "flex", gap: 8, fontSize: 11, color: "var(--text-muted)" }}>
                    <span style={{ fontFamily: "var(--font-mono)", color: "var(--purple-light)" }}>{contrib.project}</span>
                    <span>{contrib.date}</span>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    fontFamily: "var(--font-mono)",
                    color: "var(--green-primary)",
                    whiteSpace: "nowrap",
                    marginLeft: 12,
                  }}
                >
                  +{contrib.xp} XP
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

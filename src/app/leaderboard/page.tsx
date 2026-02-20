"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Medal,
  Crown,
  TrendingUp,
  TrendingDown,
  Minus,
  Flame,
  Search,
  Zap,
  Star,
  Users,
  Calendar,
} from "lucide-react";
import { getLevelInfo } from "@/lib/gamification";

const leaderboardData = [
  { rank: 1, name: "Alice Chen", username: "alicedev", xp: 1850, level: 6, streak: 32, change: 0, contributions: 68, avatar: "A" },
  { rank: 2, name: "Bob Kumar", username: "bobkumar", xp: 1420, level: 5, streak: 21, change: 1, contributions: 52, avatar: "B" },
  { rank: 3, name: "Carol Tanaka", username: "carolt", xp: 1180, level: 5, streak: 14, change: -1, contributions: 44, avatar: "C" },
  { rank: 4, name: "David Park", username: "davidp", xp: 920, level: 4, streak: 7, change: 2, contributions: 35, avatar: "D" },
  { rank: 5, name: "Eva Müller", username: "evamuller", xp: 780, level: 4, streak: 5, change: 0, contributions: 28, avatar: "E" },
  { rank: 6, name: "Frank Li", username: "frankli", xp: 650, level: 4, streak: 3, change: -1, contributions: 24, avatar: "F" },
  { rank: 7, name: "Alex Developer", username: "alexdev", xp: 720, level: 4, streak: 12, change: 3, contributions: 34, avatar: "X" },
  { rank: 8, name: "Grace Patel", username: "gracep", xp: 480, level: 3, streak: 9, change: 0, contributions: 18, avatar: "G" },
  { rank: 9, name: "Han Wu", username: "hanwu", xp: 350, level: 3, streak: 2, change: -2, contributions: 14, avatar: "H" },
  { rank: 10, name: "Iris Santos", username: "iriss", xp: 210, level: 2, streak: 4, change: 1, contributions: 9, avatar: "I" },
  { rank: 11, name: "Jack Wilson", username: "jackw", xp: 120, level: 2, streak: 1, change: 0, contributions: 5, avatar: "J" },
  { rank: 12, name: "Kim Lee", username: "kimlee", xp: 95, level: 1, streak: 0, change: -1, contributions: 4, avatar: "K" },
];

const tabs = [
  { key: "global", label: "Global", icon: Trophy },
  { key: "weekly", label: "Weekly", icon: Calendar },
  { key: "project", label: "By Project", icon: Star },
];

function RankChange({ change }: { change: number }) {
  if (change > 0) return <span style={{ color: "var(--green-primary)", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 2 }}><TrendingUp size={12} />{change}</span>;
  if (change < 0) return <span style={{ color: "var(--red-primary)", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 2 }}><TrendingDown size={12} />{Math.abs(change)}</span>;
  return <span style={{ color: "var(--text-muted)", fontSize: 12 }}><Minus size={12} /></span>;
}

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState("global");
  const [searchQuery, setSearchQuery] = useState("");

  const top3 = leaderboardData.slice(0, 3);
  const rest = leaderboardData.slice(3).filter(
    (u) => !searchQuery || u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 24px" }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: 32 }}
      >
        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, display: "flex", alignItems: "center", gap: 10 }}>
          <Trophy size={28} style={{ color: "var(--gold-primary)" }} />
          Leaderboard
        </h1>
        <p style={{ fontSize: 15, color: "var(--text-muted)" }}>
          Top contributors ranked by XP earned across all projects.
        </p>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{ display: "flex", gap: 8, marginBottom: 28 }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "8px 18px",
                borderRadius: 10,
                border: "1px solid",
                borderColor: activeTab === tab.key ? "var(--purple-primary)" : "var(--border-color)",
                background: activeTab === tab.key ? "rgba(139,92,246,0.12)" : "transparent",
                color: activeTab === tab.key ? "var(--purple-light)" : "var(--text-secondary)",
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
                fontFamily: "var(--font-body)",
              }}
            >
              <Icon size={15} />
              {tab.label}
            </button>
          );
        })}
      </motion.div>

      {/* Podium — Top 3 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 20,
          marginBottom: 40,
          alignItems: "end",
        }}
      >
        {/* Second place */}
        <PodiumCard user={top3[1]} position={2} height={200} />
        {/* First place */}
        <PodiumCard user={top3[0]} position={1} height={250} />
        {/* Third place */}
        <PodiumCard user={top3[2]} position={3} height={170} />
      </motion.div>

      {/* Search */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "8px 14px",
          borderRadius: 10,
          background: "var(--bg-card)",
          border: "1px solid var(--border-color)",
          marginBottom: 20,
          maxWidth: 350,
        }}
      >
        <Search size={16} style={{ color: "var(--text-muted)" }} />
        <input
          type="text"
          placeholder="Search contributors..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            background: "none",
            border: "none",
            outline: "none",
            color: "var(--text-primary)",
            fontSize: 14,
            width: "100%",
            fontFamily: "var(--font-body)",
          }}
        />
      </div>

      {/* Leaderboard List */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {/* Header Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "60px 1fr 100px 80px 80px 60px",
            padding: "8px 16px",
            fontSize: 12,
            color: "var(--text-muted)",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          <span>Rank</span>
          <span>Contributor</span>
          <span style={{ textAlign: "right" }}>XP</span>
          <span style={{ textAlign: "center" }}>Level</span>
          <span style={{ textAlign: "center" }}>Streak</span>
          <span style={{ textAlign: "center" }}>Δ</span>
        </div>

        {rest.map((user, i) => {
          const levelInfo = getLevelInfo(user.xp);
          const isHighlighted = user.username === "alexdev";
          return (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              style={{
                display: "grid",
                gridTemplateColumns: "60px 1fr 100px 80px 80px 60px",
                alignItems: "center",
                padding: "12px 16px",
                borderRadius: 12,
                background: isHighlighted ? "rgba(139,92,246,0.08)" : "var(--bg-card)",
                border: `1px solid ${isHighlighted ? "var(--purple-primary)" : "var(--border-color)"}`,
                transition: "all 0.2s ease",
                cursor: "pointer",
              }}
            >
              {/* Rank */}
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  fontFamily: "var(--font-mono)",
                  color: isHighlighted ? "var(--purple-light)" : "var(--text-muted)",
                }}
              >
                #{user.rank}
              </span>

              {/* User Info */}
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: `${levelInfo.color}20`,
                    border: `1px solid ${levelInfo.color}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    fontWeight: 700,
                    color: levelInfo.color,
                  }}
                >
                  {user.avatar}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>
                    {user.name}
                    {isHighlighted && <span style={{ fontSize: 11, color: "var(--purple-light)", marginLeft: 6 }}>(You)</span>}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>@{user.username}</div>
                </div>
              </div>

              {/* XP */}
              <div style={{ textAlign: "right" }}>
                <span style={{ fontSize: 15, fontWeight: 700, fontFamily: "var(--font-mono)", color: "var(--purple-light)" }}>
                  {user.xp.toLocaleString()}
                </span>
              </div>

              {/* Level */}
              <div style={{ textAlign: "center" }}>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: levelInfo.color,
                    padding: "3px 10px",
                    borderRadius: 6,
                    background: `${levelInfo.color}15`,
                  }}
                >
                  Lv.{user.level}
                </span>
              </div>

              {/* Streak */}
              <div style={{ textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                {user.streak > 0 && <Flame size={13} style={{ color: "var(--gold-primary)" }} />}
                <span style={{ fontSize: 13, fontFamily: "var(--font-mono)", color: user.streak > 0 ? "var(--gold-primary)" : "var(--text-muted)" }}>
                  {user.streak}
                </span>
              </div>

              {/* Change */}
              <div style={{ textAlign: "center" }}>
                <RankChange change={user.change} />
              </div>
            </motion.div>
          );
        })}
      </div>

      <style jsx global>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 60px 1fr 100px 80px 80px 60px"] {
            grid-template-columns: 50px 1fr 70px 50px !important;
          }
          div[style*="grid-template-columns: 60px 1fr 100px 80px 80px 60px"] > *:nth-child(5),
          div[style*="grid-template-columns: 60px 1fr 100px 80px 80px 60px"] > *:nth-child(6) {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

function PodiumCard({ user, position, height }: { user: typeof leaderboardData[0]; position: number; height: number }) {
  const levelInfo = getLevelInfo(user.xp);
  const medalColors = {
    1: { bg: "linear-gradient(135deg, #F59E0B, #FCD34D)", shadow: "var(--gold-glow)", icon: Crown },
    2: { bg: "linear-gradient(135deg, #9CA3AF, #D1D5DB)", shadow: "rgba(156,163,175,0.3)", icon: Medal },
    3: { bg: "linear-gradient(135deg, #B45309, #F59E0B)", shadow: "rgba(180,83,9,0.3)", icon: Medal },
  };
  const medal = medalColors[position as 1 | 2 | 3];
  const MedalIcon = medal.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: position === 1 ? 0.2 : position === 2 ? 0.3 : 0.4 }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: 24,
        borderRadius: 20,
        background: "var(--bg-card)",
        border: position === 1 ? "1px solid rgba(245,158,11,0.3)" : "1px solid var(--border-color)",
        minHeight: height,
        justifyContent: "center",
        position: "relative",
        transition: "all 0.3s ease",
      }}
    >
      {/* Medal */}
      <div
        style={{
          width: position === 1 ? 52 : 40,
          height: position === 1 ? 52 : 40,
          borderRadius: "50%",
          background: medal.bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 16,
          boxShadow: `0 0 20px ${medal.shadow}`,
        }}
      >
        <MedalIcon size={position === 1 ? 24 : 18} color="white" />
      </div>

      {/* Avatar */}
      <div
        style={{
          width: position === 1 ? 64 : 52,
          height: position === 1 ? 64 : 52,
          borderRadius: 16,
          background: `${levelInfo.color}20`,
          border: `2px solid ${levelInfo.color}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: position === 1 ? 24 : 20,
          fontWeight: 800,
          color: levelInfo.color,
          marginBottom: 12,
          boxShadow: position === 1 ? `0 0 25px ${levelInfo.color}30` : "none",
        }}
      >
        {user.avatar}
      </div>

      <div style={{ fontSize: position === 1 ? 16 : 14, fontWeight: 700, marginBottom: 2 }}>
        {user.name}
      </div>
      <div style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: 12 }}>
        @{user.username}
      </div>

      {/* XP */}
      <div
        style={{
          fontSize: position === 1 ? 24 : 18,
          fontWeight: 800,
          fontFamily: "var(--font-mono)",
          color: "var(--purple-light)",
          marginBottom: 4,
        }}
      >
        {user.xp.toLocaleString()} XP
      </div>
      <div
        style={{
          fontSize: 11,
          color: levelInfo.color,
          fontWeight: 600,
          padding: "2px 8px",
          borderRadius: 4,
          background: `${levelInfo.color}15`,
        }}
      >
        Lv.{user.level} · {levelInfo.name}
      </div>

      {/* Streak */}
      {user.streak > 0 && (
        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 10, fontSize: 12, color: "var(--gold-primary)" }}>
          <Flame size={13} className="animate-fire" />
          {user.streak} day streak
        </div>
      )}
    </motion.div>
  );
}

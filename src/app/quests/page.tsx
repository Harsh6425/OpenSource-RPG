"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ScrollText,
  Search,
  Filter,
  Clock,
  User,
  CheckCircle,
  Eye,
  Grab,
  ChevronDown,
  ExternalLink,
  Sparkles,
} from "lucide-react";

type QuestStatus = "available" | "claimed" | "in_review" | "completed";
type Difficulty = "all" | "easy" | "medium" | "hard";

interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  points: number;
  status: QuestStatus;
  project: string;
  tech: string;
  claimedBy?: string;
  estimatedTime: string;
}

const allQuests: Quest[] = [
  { id: "1", title: "Fix login page responsiveness", description: "The login page breaks on mobile devices below 375px width. Fix the CSS layout.", difficulty: "easy", points: 10, status: "available", project: "opensource-rpg", tech: "React, CSS", estimatedTime: "1-2 hours" },
  { id: "2", title: "Add dark mode toggle to settings", description: "Create a toggle switch in the settings page that switches between dark and light themes.", difficulty: "easy", points: 10, status: "available", project: "opensource-rpg", tech: "React, Tailwind", estimatedTime: "2-3 hours" },
  { id: "3", title: "Implement user profile API endpoint", description: "Create GET/PUT endpoints for user profiles with validation and authentication.", difficulty: "medium", points: 20, status: "claimed", project: "opensource-rpg", tech: "Node.js, Prisma", claimedBy: "davidp", estimatedTime: "3-5 hours" },
  { id: "4", title: "Build contribution heatmap component", description: "Create a GitHub-style contribution heatmap using SVG/Canvas.", difficulty: "medium", points: 20, status: "available", project: "opensource-rpg", tech: "React, SVG", estimatedTime: "4-6 hours" },
  { id: "5", title: "Create GitHub webhook handler", description: "Build webhook endpoint to handle PR events (opened, merged, closed) with signature verification.", difficulty: "hard", points: 30, status: "in_review", project: "opensource-rpg", tech: "Node.js, GitHub API", claimedBy: "bobkumar", estimatedTime: "6-8 hours" },
  { id: "6", title: "Implement real-time leaderboard", description: "Build a WebSocket-based real-time leaderboard with smooth rank animations.", difficulty: "hard", points: 30, status: "available", project: "opensource-rpg", tech: "WebSocket, Redis", estimatedTime: "8-10 hours" },
  { id: "7", title: "Add unit tests for gamification engine", description: "Write comprehensive tests for XP calculation, level progression, and streak logic.", difficulty: "medium", points: 20, status: "completed", project: "opensource-rpg", tech: "Jest, TypeScript", claimedBy: "alicedev", estimatedTime: "3-4 hours" },
  { id: "8", title: "Write API documentation", description: "Document all REST API endpoints with request/response examples using OpenAPI spec.", difficulty: "easy", points: 10, status: "available", project: "opensource-rpg", tech: "Markdown, OpenAPI", estimatedTime: "2-4 hours" },
  { id: "9", title: "Optimize database queries", description: "Profile and optimize slow leaderboard queries. Add proper indexing.", difficulty: "hard", points: 30, status: "available", project: "opensource-rpg", tech: "Prisma, SQL", estimatedTime: "5-7 hours" },
  { id: "10", title: "Build badge notification system", description: "Create toast notifications when users earn new badges with animations.", difficulty: "medium", points: 20, status: "available", project: "opensource-rpg", tech: "React, SSE", estimatedTime: "3-5 hours" },
  { id: "11", title: "Add pagination to API responses", description: "Implement cursor-based pagination for all list endpoints.", difficulty: "easy", points: 10, status: "available", project: "api-gateway", tech: "Node.js, Prisma", estimatedTime: "2-3 hours" },
  { id: "12", title: "Create onboarding flow", description: "Build a step-by-step onboarding experience for new users.", difficulty: "medium", points: 20, status: "available", project: "opensource-rpg", tech: "React, Framer Motion", estimatedTime: "4-6 hours" },
];

const statusConfig = {
  available: { label: "Available", color: "var(--green-primary)", bg: "rgba(16,185,129,0.12)", icon: Sparkles },
  claimed: { label: "Claimed", color: "var(--gold-primary)", bg: "rgba(245,158,11,0.12)", icon: Grab },
  in_review: { label: "In Review", color: "var(--blue-primary)", bg: "rgba(59,130,246,0.12)", icon: Eye },
  completed: { label: "Completed", color: "var(--purple-primary)", bg: "rgba(139,92,246,0.12)", icon: CheckCircle },
};

const columns: { key: QuestStatus; label: string }[] = [
  { key: "available", label: "Available" },
  { key: "claimed", label: "Claimed" },
  { key: "in_review", label: "In Review" },
  { key: "completed", label: "Completed" },
];

export default function QuestsPage() {
  const [filterDifficulty, setFilterDifficulty] = useState<Difficulty>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");

  const filteredQuests = allQuests.filter((q) => {
    if (filterDifficulty !== "all" && q.difficulty !== filterDifficulty) return false;
    if (searchQuery && !q.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 24px" }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: 32 }}
      >
        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, display: "flex", alignItems: "center", gap: 10 }}>
          <ScrollText size={28} style={{ color: "var(--purple-light)" }} />
          Quest Board
        </h1>
        <p style={{ fontSize: 15, color: "var(--text-muted)" }}>
          Browse available quests, claim issues, and earn XP for your contributions.
        </p>
      </motion.div>

      {/* Filters Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 28,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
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
            flex: "1 1 250px",
            maxWidth: 400,
          }}
        >
          <Search size={16} style={{ color: "var(--text-muted)" }} />
          <input
            type="text"
            placeholder="Search quests..."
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

        {/* Difficulty Filter */}
        <div style={{ display: "flex", gap: 6 }}>
          {(["all", "easy", "medium", "hard"] as Difficulty[]).map((d) => (
            <button
              key={d}
              onClick={() => setFilterDifficulty(d)}
              style={{
                padding: "6px 14px",
                borderRadius: 8,
                border: "1px solid",
                borderColor: filterDifficulty === d ? "var(--purple-primary)" : "var(--border-color)",
                background: filterDifficulty === d ? "rgba(139,92,246,0.12)" : "var(--bg-card)",
                color: filterDifficulty === d ? "var(--purple-light)" : "var(--text-secondary)",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
                fontFamily: "var(--font-body)",
              }}
            >
              {d === "all" ? "All" : d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>

        {/* View Toggle */}
        <div style={{ display: "flex", gap: 4, marginLeft: "auto" }}>
          {(["kanban", "list"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              style={{
                padding: "6px 14px",
                borderRadius: 8,
                border: "1px solid",
                borderColor: viewMode === mode ? "var(--purple-primary)" : "var(--border-color)",
                background: viewMode === mode ? "rgba(139,92,246,0.12)" : "transparent",
                color: viewMode === mode ? "var(--purple-light)" : "var(--text-muted)",
                fontSize: 13,
                cursor: "pointer",
                fontFamily: "var(--font-body)",
              }}
            >
              {mode === "kanban" ? "Board" : "List"}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Kanban Board View */}
      {viewMode === "kanban" ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 20,
          }}
        >
          {columns.map((col, ci) => {
            const colQuests = filteredQuests.filter((q) => q.status === col.key);
            const config = statusConfig[col.key];
            const StatusIcon = config.icon;
            return (
              <motion.div
                key={col.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: ci * 0.1 }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 16,
                    padding: "8px 12px",
                    borderRadius: 10,
                    background: config.bg,
                  }}
                >
                  <StatusIcon size={14} style={{ color: config.color }} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: config.color }}>
                    {col.label}
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: config.color,
                      background: `${config.color}18`,
                      padding: "2px 8px",
                      borderRadius: 6,
                      marginLeft: "auto",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {colQuests.length}
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <AnimatePresence>
                    {colQuests.map((quest) => (
                      <QuestCard key={quest.id} quest={quest} compact />
                    ))}
                  </AnimatePresence>
                  {colQuests.length === 0 && (
                    <div
                      style={{
                        padding: 24,
                        borderRadius: 12,
                        border: "1px dashed var(--border-color)",
                        textAlign: "center",
                        fontSize: 13,
                        color: "var(--text-muted)",
                      }}
                    >
                      No quests here
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <AnimatePresence>
            {filteredQuests.map((quest) => (
              <QuestCard key={quest.id} quest={quest} />
            ))}
          </AnimatePresence>
        </div>
      )}

      <style jsx global>{`
        @media (max-width: 1024px) {
          div[style*="grid-template-columns: repeat(4, 1fr)"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          div[style*="grid-template-columns: repeat(4, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

function QuestCard({ quest, compact = false }: { quest: Quest; compact?: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const config = statusConfig[quest.status];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      style={{
        padding: compact ? 16 : 20,
        borderRadius: 14,
        background: "var(--bg-card)",
        border: "1px solid var(--border-color)",
        cursor: "pointer",
        transition: "all 0.2s ease",
      }}
      onClick={() => setExpanded(!expanded)}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: compact ? 13 : 15, fontWeight: 600, marginBottom: 8, lineHeight: 1.4 }}>
            {quest.title}
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            <span
              className={`difficulty-${quest.difficulty}`}
              style={{ padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600 }}
            >
              {quest.difficulty.charAt(0).toUpperCase() + quest.difficulty.slice(1)}
            </span>
            {!compact && (
              <span
                style={{
                  padding: "2px 8px",
                  borderRadius: 6,
                  fontSize: 11,
                  fontWeight: 600,
                  background: config.bg,
                  color: config.color,
                }}
              >
                {config.label}
              </span>
            )}
            <span style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
              {quest.project}
            </span>
          </div>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div
            style={{
              fontSize: compact ? 16 : 20,
              fontWeight: 800,
              fontFamily: "var(--font-mono)",
              color: "var(--purple-light)",
            }}
          >
            +{quest.points}
          </div>
          <div style={{ fontSize: 10, color: "var(--text-muted)" }}>XP</div>
        </div>
      </div>

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: "hidden" }}
          >
            <div
              style={{
                marginTop: 14,
                paddingTop: 14,
                borderTop: "1px solid var(--border-color)",
              }}
            >
              <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 12, lineHeight: 1.6 }}>
                {quest.description}
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: 12, color: "var(--text-muted)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <Clock size={12} /> {quest.estimatedTime}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <Filter size={12} /> {quest.tech}
                </span>
                {quest.claimedBy && (
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <User size={12} /> {quest.claimedBy}
                  </span>
                )}
              </div>
              {quest.status === "available" && (
                <button
                  className="btn-primary"
                  style={{ marginTop: 14, padding: "8px 20px", fontSize: 13 }}
                  onClick={(e) => { e.stopPropagation(); }}
                >
                  <Grab size={14} />
                  Claim Quest
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

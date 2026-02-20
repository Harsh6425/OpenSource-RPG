"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  Plus,
  Users,
  GitPullRequest,
  Zap,
  Tag,
  Save,
  Eye,
  TrendingUp,
} from "lucide-react";

const mockProjects = [
  {
    id: "1",
    name: "OpenSource RPG",
    repoUrl: "https://github.com/apertre/opensource-rpg",
    isActive: true,
    contributors: 12,
    totalPRs: 45,
    totalXpAwarded: 1850,
    easyPoints: 10,
    mediumPoints: 20,
    hardPoints: 30,
  },
  {
    id: "2",
    name: "API Gateway",
    repoUrl: "https://github.com/apertre/api-gateway",
    isActive: true,
    contributors: 8,
    totalPRs: 23,
    totalXpAwarded: 920,
    easyPoints: 10,
    mediumPoints: 25,
    hardPoints: 35,
  },
];

const topContributors = [
  { name: "Alice Chen", username: "alicedev", xp: 450, prs: 15, avatar: "A" },
  { name: "Bob Kumar", username: "bobkumar", xp: 380, prs: 12, avatar: "B" },
  { name: "Carol Tanaka", username: "carolt", xp: 290, prs: 10, avatar: "C" },
  { name: "David Park", username: "davidp", xp: 210, prs: 7, avatar: "D" },
  { name: "Eva Müller", username: "evamuller", xp: 180, prs: 6, avatar: "E" },
];

const pendingReviews = [
  { prNumber: 48, title: "Implement SSE notifications", author: "bobkumar", difficulty: "hard", timeAgo: "2h ago" },
  { prNumber: 46, title: "Add pagination to quest list", author: "davidp", difficulty: "easy", timeAgo: "5h ago" },
  { prNumber: 44, title: "Fix streak calculation edge case", author: "evamuller", difficulty: "medium", timeAgo: "1d ago" },
];

export default function AdminPage() {
  const [selectedProject, setSelectedProject] = useState(mockProjects[0]);
  const [showAddProject, setShowAddProject] = useState(false);

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: 32, display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}
      >
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, display: "flex", alignItems: "center", gap: 10 }}>
            <Settings size={28} style={{ color: "var(--purple-light)" }} />
            Admin Dashboard
          </h1>
          <p style={{ fontSize: 15, color: "var(--text-muted)" }}>
            Manage projects, configure point values, and review contributor activity.
          </p>
        </div>
        <button
          className="btn-primary"
          onClick={() => setShowAddProject(!showAddProject)}
          style={{ fontSize: 14 }}
        >
          <Plus size={16} />
          Register Project
        </button>
      </motion.div>

      {/* Add Project Form (conditionally shown) */}
      {showAddProject && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="glass-card"
          style={{ padding: 24, marginBottom: 24 }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Register New Repository</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>
                Repository URL
              </label>
              <input
                placeholder="https://github.com/owner/repo"
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: 10,
                  border: "1px solid var(--border-color)",
                  background: "var(--bg-secondary)",
                  color: "var(--text-primary)",
                  fontSize: 14,
                  outline: "none",
                  fontFamily: "var(--font-mono)",
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>
                Project Name
              </label>
              <input
                placeholder="My Awesome Project"
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: 10,
                  border: "1px solid var(--border-color)",
                  background: "var(--bg-secondary)",
                  color: "var(--text-primary)",
                  fontSize: 14,
                  outline: "none",
                  fontFamily: "var(--font-body)",
                }}
              />
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <button className="btn-primary" style={{ padding: "8px 20px", fontSize: 13 }}>
              <Save size={14} /> Register
            </button>
            <button className="btn-secondary" onClick={() => setShowAddProject(false)} style={{ padding: "8px 20px", fontSize: 13 }}>
              Cancel
            </button>
          </div>
        </motion.div>
      )}

      {/* Projects List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{ display: "flex", gap: 12, marginBottom: 28 }}
      >
        {mockProjects.map((project) => (
          <button
            key={project.id}
            onClick={() => setSelectedProject(project)}
            style={{
              padding: "12px 20px",
              borderRadius: 12,
              border: "1px solid",
              borderColor: selectedProject.id === project.id ? "var(--purple-primary)" : "var(--border-color)",
              background: selectedProject.id === project.id ? "rgba(139,92,246,0.1)" : "var(--bg-card)",
              color: selectedProject.id === project.id ? "var(--purple-light)" : "var(--text-secondary)",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s ease",
              fontFamily: "var(--font-body)",
            }}
          >
            {project.name}
          </button>
        ))}
      </motion.div>

      {/* Project Overview */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 28 }}>
        {[
          { label: "Contributors", value: selectedProject.contributors, icon: Users, color: "var(--purple-primary)" },
          { label: "Total PRs", value: selectedProject.totalPRs, icon: GitPullRequest, color: "var(--green-primary)" },
          { label: "XP Awarded", value: selectedProject.totalXpAwarded, icon: Zap, color: "var(--gold-primary)" },
          { label: "Pending Reviews", value: pendingReviews.length, icon: Eye, color: "var(--blue-primary)" },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.05 }}
              className="stat-card"
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div style={{ padding: 8, borderRadius: 10, background: `${stat.color}15` }}>
                  <Icon size={18} style={{ color: stat.color }} />
                </div>
              </div>
              <div style={{ fontSize: 26, fontWeight: 800, fontFamily: "var(--font-mono)", color: stat.color }}>
                {stat.value.toLocaleString()}
              </div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{stat.label}</div>
            </motion.div>
          );
        })}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* Point Configuration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card"
          style={{ padding: 24 }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
            <Tag size={16} style={{ color: "var(--purple-light)" }} />
            Point Configuration
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { label: "Easy Tasks", key: "easyPoints", color: "var(--green-primary)", desc: "documentation, typo fixes, small UI tweaks" },
              { label: "Medium Tasks", key: "mediumPoints", color: "var(--gold-primary)", desc: "bug fixes, small features, API endpoints" },
              { label: "Hard Tasks", key: "hardPoints", color: "var(--red-primary)", desc: "complex features, optimizations, architecture" },
            ].map((item) => (
              <div key={item.key} style={{ padding: 16, borderRadius: 12, background: "var(--bg-secondary)", border: "1px solid var(--border-color)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: item.color }}>{item.label}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <input
                      type="number"
                      defaultValue={(selectedProject as Record<string, unknown>)[item.key] as number}
                      style={{
                        width: 60,
                        padding: "6px 10px",
                        borderRadius: 8,
                        border: "1px solid var(--border-color)",
                        background: "var(--bg-card)",
                        color: item.color,
                        fontSize: 16,
                        fontWeight: 700,
                        fontFamily: "var(--font-mono)",
                        textAlign: "center",
                        outline: "none",
                      }}
                    />
                    <span style={{ fontSize: 13, color: "var(--text-muted)" }}>XP</span>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{item.desc}</div>
              </div>
            ))}
            <button className="btn-primary" style={{ padding: "10px 20px", fontSize: 13, alignSelf: "flex-start" }}>
              <Save size={14} /> Save Configuration
            </button>
          </div>
        </motion.div>

        {/* Pending PRs & Top Contributors */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Pending Reviews */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="glass-card"
            style={{ padding: 24 }}
          >
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
              <Eye size={16} style={{ color: "var(--blue-primary)" }} />
              Pending Reviews
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {pendingReviews.map((pr, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: 14,
                    borderRadius: 10,
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--border-color)",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
                      <span style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>#{pr.prNumber}</span> {pr.title}
                    </div>
                    <div style={{ display: "flex", gap: 8, fontSize: 11, color: "var(--text-muted)" }}>
                      <span>@{pr.author}</span>
                      <span className={`difficulty-${pr.difficulty}`} style={{ padding: "1px 6px", borderRadius: 4, fontWeight: 600 }}>
                        {pr.difficulty}
                      </span>
                      <span>{pr.timeAgo}</span>
                    </div>
                  </div>
                  <button className="btn-secondary" style={{ padding: "6px 12px", fontSize: 12 }}>
                    Review
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Top Contributors */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card"
            style={{ padding: 24 }}
          >
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
              <TrendingUp size={16} style={{ color: "var(--green-primary)" }} />
              Top Contributors
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {topContributors.map((user, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "8px 0",
                    borderBottom: i < topContributors.length - 1 ? "1px solid var(--border-color)" : "none",
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text-muted)", fontFamily: "var(--font-mono)", width: 24 }}>
                    {i + 1}
                  </span>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: "rgba(139,92,246,0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 14,
                      fontWeight: 700,
                      color: "var(--purple-light)",
                    }}
                  >
                    {user.avatar}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{user.name}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                      {user.prs} PRs
                    </div>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 700, fontFamily: "var(--font-mono)", color: "var(--purple-light)" }}>
                    {user.xp} XP
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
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

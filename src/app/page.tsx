"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  Swords,
  Zap,
  Trophy,
  Flame,
  Target,
  Shield,
  Star,
  GitPullRequest,
  Users,
  ArrowRight,
  Sparkles,
  Github,
  ChevronRight,
} from "lucide-react";

// Animated counter component
function AnimatedCounter({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// Floating particles background
function ParticlesBg() {
  return (
    <div className="particles-bg">
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            opacity: Math.random() * 0.3 + 0.1,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${Math.random() * 4 + 4}s`,
            background: i % 3 === 0
              ? "var(--purple-primary)"
              : i % 3 === 1
              ? "var(--gold-primary)"
              : "var(--green-primary)",
          }}
        />
      ))}
    </div>
  );
}

const features = [
  {
    icon: Zap,
    title: "XP & Leveling",
    desc: "Earn experience points for every contribution. Level up from Newbie to Open Source Legend.",
    color: "var(--purple-primary)",
    glow: "var(--purple-glow)",
  },
  {
    icon: Flame,
    title: "Streaks & Multipliers",
    desc: "Maintain daily streaks for up to 2x XP multiplier. Streak freezes prevent burnout.",
    color: "var(--gold-primary)",
    glow: "var(--gold-glow)",
  },
  {
    icon: Trophy,
    title: "Leaderboards",
    desc: "Compete on global, project-specific, and weekly leaderboards. Climb the ranks.",
    color: "var(--green-primary)",
    glow: "var(--green-glow)",
  },
  {
    icon: Target,
    title: "Quest Board",
    desc: "Browse issues as quests with difficulty ratings. Claim and complete to earn XP.",
    color: "#EF4444",
    glow: "rgba(239, 68, 68, 0.3)",
  },
  {
    icon: Shield,
    title: "Badges & Achievements",
    desc: "Unlock 12+ unique badges from Bug Hunter to Open Source Champion.",
    color: "#3B82F6",
    glow: "rgba(59, 130, 246, 0.3)",
  },
  {
    icon: Star,
    title: "Seasons & Events",
    desc: "Compete in time-limited seasons like Apertre 3.0 with special multipliers.",
    color: "#EC4899",
    glow: "rgba(236, 72, 153, 0.3)",
  },
];

const stats = [
  { label: "Contributors", value: 1234, icon: Users },
  { label: "PRs Merged", value: 8567, icon: GitPullRequest },
  { label: "XP Awarded", value: 245000, suffix: "+", icon: Zap },
  { label: "Badges Earned", value: 3420, icon: Shield },
];

const levels = [
  { level: 1, name: "Newbie", xp: "0-100", color: "#9CA3AF" },
  { level: 2, name: "Contributor", xp: "100-300", color: "#60A5FA" },
  { level: 3, name: "Developer", xp: "300-600", color: "#34D399" },
  { level: 4, name: "Maintainer", xp: "600-1000", color: "#A78BFA" },
  { level: 5, name: "Core Team", xp: "1000-1500", color: "#F59E0B" },
  { level: 6, name: "Legend", xp: "1500+", color: "#EF4444" },
];

export default function LandingPage() {
  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <ParticlesBg />

      {/* ===== HERO SECTION ===== */}
      <section
        style={{
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Gradient orbs */}
        <div
          style={{
            position: "absolute",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
            top: "-200px",
            right: "-100px",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 70%)",
            bottom: "-100px",
            left: "-50px",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: 900, textAlign: "center" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 18px",
                borderRadius: 100,
                background: "rgba(139, 92, 246, 0.12)",
                border: "1px solid rgba(139, 92, 246, 0.3)",
                color: "var(--purple-light)",
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 28,
              }}
            >
              <Sparkles size={14} />
              Apertre 3.0 Season is Live
              <ChevronRight size={14} />
            </div>

            {/* Headline */}
            <h1
              style={{
                fontSize: "clamp(36px, 6vw, 72px)",
                fontWeight: 900,
                lineHeight: 1.1,
                marginBottom: 24,
                letterSpacing: "-0.02em",
              }}
            >
              Turn Every{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, var(--purple-light), var(--gold-primary))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
                className="animate-gradient"
              >
                Contribution
              </span>
              <br />
              Into an Adventure
            </h1>

            {/* Subtitle */}
            <p
              style={{
                fontSize: "clamp(16px, 2.5vw, 20px)",
                color: "var(--text-secondary)",
                maxWidth: 600,
                margin: "0 auto 40px",
                lineHeight: 1.6,
              }}
            >
              Open source contributions become XP, levels, badges, and streaks.
              Compete on leaderboards. Complete quests. Level up your developer journey.
            </p>

            {/* CTA Buttons */}
            <div
              style={{
                display: "flex",
                gap: 16,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <Link href="/dashboard" className="btn-primary" style={{ padding: "14px 32px", fontSize: 16 }}>
                <Github size={18} />
                Start Your Journey
                <ArrowRight size={16} />
              </Link>
              <Link href="/leaderboard" className="btn-secondary" style={{ padding: "14px 32px", fontSize: 16 }}>
                <Trophy size={18} />
                View Leaderboard
              </Link>
            </div>
          </motion.div>

          {/* Live Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: 16,
              marginTop: 80,
              padding: 24,
              borderRadius: 20,
              background: "rgba(22, 22, 31, 0.6)",
              backdropFilter: "blur(12px)",
              border: "1px solid var(--border-color)",
            }}
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} style={{ textAlign: "center" }}>
                  <Icon size={20} style={{ color: "var(--purple-light)", marginBottom: 8 }} />
                  <div
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      fontFamily: "var(--font-mono)",
                      background: "linear-gradient(135deg, var(--text-primary), var(--purple-light))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section
        style={{
          padding: "100px 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: "center", marginBottom: 60 }}
          >
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 800,
                marginBottom: 16,
              }}
            >
              Level Up Your{" "}
              <span style={{ color: "var(--purple-light)" }}>Open Source</span>{" "}
              Game
            </h2>
            <p
              style={{
                fontSize: 18,
                color: "var(--text-secondary)",
                maxWidth: 500,
                margin: "0 auto",
              }}
            >
              Everything you need to make contributing addictive
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 24,
            }}
          >
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass-card"
                  style={{
                    padding: 32,
                    cursor: "default",
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      background: `${feature.color}18`,
                      border: `1px solid ${feature.color}40`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 20,
                    }}
                  >
                    <Icon size={22} style={{ color: feature.color }} />
                  </div>
                  <h3
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      marginBottom: 10,
                      color: "var(--text-primary)",
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14,
                      color: "var(--text-secondary)",
                      lineHeight: 1.7,
                    }}
                  >
                    {feature.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== LEVEL PROGRESSION SECTION ===== */}
      <section
        style={{
          padding: "100px 24px",
          position: "relative",
          zIndex: 1,
          background: "linear-gradient(180deg, transparent, rgba(139, 92, 246, 0.03), transparent)",
        }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: "center", marginBottom: 60 }}
          >
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 800,
                marginBottom: 16,
              }}
            >
              Your Journey to{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, var(--gold-primary), var(--red-primary))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Legend
              </span>
            </h2>
            <p
              style={{
                fontSize: 18,
                color: "var(--text-secondary)",
                maxWidth: 500,
                margin: "0 auto",
              }}
            >
              6 levels of progression, each with unique rewards
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: 16,
            }}
          >
            {levels.map((level, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                style={{
                  textAlign: "center",
                  padding: 24,
                  borderRadius: 16,
                  background: "var(--bg-card)",
                  border: `1px solid ${level.color}30`,
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: `${level.color}20`,
                    border: `2px solid ${level.color}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 14px",
                    fontSize: 22,
                    fontWeight: 800,
                    color: level.color,
                    fontFamily: "var(--font-mono)",
                    boxShadow: `0 0 20px ${level.color}30`,
                  }}
                >
                  {level.level}
                </div>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: level.color,
                    marginBottom: 4,
                  }}
                >
                  {level.name}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: "var(--text-muted)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {level.xp} XP
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section
        style={{
          padding: "100px 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            maxWidth: 700,
            margin: "0 auto",
            textAlign: "center",
            padding: 60,
            borderRadius: 24,
            background: "linear-gradient(135deg, rgba(139,92,246,0.08), rgba(245,158,11,0.05))",
            border: "1px solid var(--border-color)",
          }}
        >
          <Swords size={40} style={{ color: "var(--purple-light)", marginBottom: 20 }} />
          <h2
            style={{
              fontSize: 32,
              fontWeight: 800,
              marginBottom: 16,
            }}
          >
            Ready to Begin?
          </h2>
          <p
            style={{
              fontSize: 16,
              color: "var(--text-secondary)",
              marginBottom: 32,
              maxWidth: 400,
              margin: "0 auto 32px",
              lineHeight: 1.7,
            }}
          >
            Connect your GitHub account and start earning XP with your very first contribution.
          </p>
          <Link href="/dashboard" className="btn-primary" style={{ padding: "16px 40px", fontSize: 16 }}>
            <Github size={20} />
            Connect GitHub & Start
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        style={{
          padding: "40px 24px",
          borderTop: "1px solid var(--border-color)",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            color: "var(--text-muted)",
            fontSize: 14,
          }}
        >
          <Swords size={16} style={{ color: "var(--purple-primary)" }} />
          <span>OpenSource RPG</span>
          <span>·</span>
          <span>Built for the open source community</span>
        </div>
      </footer>
    </div>
  );
}

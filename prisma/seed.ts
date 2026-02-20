import { PrismaClient } from "@prisma/client";
import { BADGE_DEFINITIONS } from "../src/lib/gamification";

const prisma = new PrismaClient();

async function main() {
  console.log("🎮 Seeding OpenSource RPG database...");

  // Seed Badges
  for (const badge of BADGE_DEFINITIONS) {
    await prisma.badge.upsert({
      where: { name: badge.name },
      update: {},
      create: badge,
    });
  }
  console.log(`✅ Seeded ${BADGE_DEFINITIONS.length} badges`);

  // Seed a demo season
  const season = await prisma.season.upsert({
    where: { id: "demo-season-1" },
    update: {},
    create: {
      id: "demo-season-1",
      name: "Apertre 3.0",
      description: "The third edition of Apertre open source program",
      startDate: new Date("2026-02-01"),
      endDate: new Date("2026-03-01"),
      isActive: true,
      xpMultiplier: 1.0,
    },
  });
  console.log(`✅ Seeded season: ${season.name}`);

  // Create demo users for leaderboard showcase
  const demoUsers = [
    { id: "demo-1", name: "Alice Chen", username: "alicedev", totalXp: 1850, level: 6, currentStreak: 32, longestStreak: 45, image: "" },
    { id: "demo-2", name: "Bob Kumar", username: "bobkumar", totalXp: 1420, level: 5, currentStreak: 21, longestStreak: 28, image: "" },
    { id: "demo-3", name: "Carol Tanaka", username: "carolt", totalXp: 1180, level: 5, currentStreak: 14, longestStreak: 20, image: "" },
    { id: "demo-4", name: "David Park", username: "davidp", totalXp: 920, level: 4, currentStreak: 7, longestStreak: 15, image: "" },
    { id: "demo-5", name: "Eva Müller", username: "evamuller", totalXp: 780, level: 4, currentStreak: 5, longestStreak: 12, image: "" },
    { id: "demo-6", name: "Frank Li", username: "frankli", totalXp: 650, level: 4, currentStreak: 3, longestStreak: 10, image: "" },
    { id: "demo-7", name: "Grace Patel", username: "gracep", totalXp: 480, level: 3, currentStreak: 9, longestStreak: 14, image: "" },
    { id: "demo-8", name: "Han Wu", username: "hanwu", totalXp: 350, level: 3, currentStreak: 2, longestStreak: 8, image: "" },
    { id: "demo-9", name: "Iris Santos", username: "iriss", totalXp: 210, level: 2, currentStreak: 4, longestStreak: 6, image: "" },
    { id: "demo-10", name: "Jack Wilson", username: "jackw", totalXp: 120, level: 2, currentStreak: 1, longestStreak: 3, image: "" },
  ];

  for (const user of demoUsers) {
    await prisma.user.upsert({
      where: { id: user.id },
      update: {},
      create: {
        ...user,
        email: `${user.username}@demo.com`,
        role: "contributor",
      },
    });
  }
  console.log(`✅ Seeded ${demoUsers.length} demo users`);

  // Seed demo project
  const project = await prisma.project.upsert({
    where: { repoUrl: "https://github.com/apertre/opensource-rpg" },
    update: {},
    create: {
      id: "demo-project-1",
      name: "OpenSource RPG",
      description: "The gamification platform itself!",
      repoUrl: "https://github.com/apertre/opensource-rpg",
      repoOwner: "apertre",
      repoName: "opensource-rpg",
      adminId: "demo-1",
      seasonId: "demo-season-1",
    },
  });

  // Seed demo quests
  const quests = [
    { title: "Fix login page responsiveness", difficulty: "easy", points: 10, status: "available", techStack: "React, CSS" },
    { title: "Add dark mode toggle to dashboard", difficulty: "easy", points: 10, status: "available", techStack: "React, Tailwind" },
    { title: "Implement user profile API endpoint", difficulty: "medium", points: 20, status: "claimed", techStack: "Node.js, Prisma", claimedById: "demo-4" },
    { title: "Build contribution heatmap component", difficulty: "medium", points: 20, status: "available", techStack: "React, D3.js" },
    { title: "Create GitHub webhook handler", difficulty: "hard", points: 30, status: "in_review", techStack: "Node.js, GitHub API", claimedById: "demo-2" },
    { title: "Implement real-time leaderboard", difficulty: "hard", points: 30, status: "available", techStack: "WebSocket, Redis" },
    { title: "Add unit tests for gamification engine", difficulty: "medium", points: 20, status: "completed", techStack: "Jest, TypeScript", claimedById: "demo-1" },
    { title: "Write API documentation", difficulty: "easy", points: 10, status: "available", techStack: "Markdown" },
    { title: "Optimize database queries for leaderboard", difficulty: "hard", points: 30, status: "available", techStack: "Prisma, SQL" },
    { title: "Build badge notification system", difficulty: "medium", points: 20, status: "available", techStack: "React, SSE" },
  ];

  for (const quest of quests) {
    await prisma.quest.create({
      data: {
        ...quest,
        projectId: project.id,
      },
    });
  }
  console.log(`✅ Seeded ${quests.length} demo quests`);

  // Seed some demo contributions
  const contributions = [
    { userId: "demo-1", prNumber: 42, prTitle: "Implement XP calculation engine", contributionType: "pr_merge", xpEarned: 30, difficulty: "hard", status: "approved" },
    { userId: "demo-1", prNumber: 38, prTitle: "Add badge system API", contributionType: "pr_merge", xpEarned: 20, difficulty: "medium", status: "approved" },
    { userId: "demo-2", prNumber: 45, prTitle: "Build leaderboard component", contributionType: "pr_merge", xpEarned: 30, difficulty: "hard", status: "approved" },
    { userId: "demo-3", prNumber: 40, prTitle: "Fix streak calculation bug", contributionType: "pr_merge", xpEarned: 20, difficulty: "medium", status: "approved" },
    { userId: "demo-4", prNumber: 36, prTitle: "Add documentation for API", contributionType: "documentation", xpEarned: 5, difficulty: "easy", status: "approved" },
  ];

  for (const contrib of contributions) {
    await prisma.contribution.create({
      data: {
        ...contrib,
        projectId: project.id,
        prUrl: `https://github.com/apertre/opensource-rpg/pull/${contrib.prNumber}`,
      },
    });
  }
  console.log(`✅ Seeded ${contributions.length} demo contributions`);

  // Award some badges to demo users
  const badges = await prisma.badge.findMany();
  const firstCommitBadge = badges.find(b => b.name === "First Commit");
  const streakMasterBadge = badges.find(b => b.name === "Streak Master");
  const centurionBadge = badges.find(b => b.name === "Centurion");

  if (firstCommitBadge) {
    for (const userId of ["demo-1", "demo-2", "demo-3", "demo-4", "demo-5"]) {
      await prisma.userBadge.create({ data: { userId, badgeId: firstCommitBadge.id } });
    }
  }
  if (streakMasterBadge) {
    for (const userId of ["demo-1", "demo-2", "demo-3"]) {
      await prisma.userBadge.create({ data: { userId, badgeId: streakMasterBadge.id } });
    }
  }
  if (centurionBadge) {
    await prisma.userBadge.create({ data: { userId: "demo-1", badgeId: centurionBadge.id } });
  }
  console.log("✅ Seeded demo badges");

  console.log("\n🎉 Database seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

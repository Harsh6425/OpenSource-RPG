import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";
import { calculateXp, getLevelInfo, POINT_VALUES } from "@/lib/gamification";

// GitHub Webhook handler
export async function POST(request: Request) {
  try {
    const event = request.headers.get("x-github-event");
    const body = await request.json();

    if (event === "pull_request") {
      return handlePullRequest(body);
    }

    if (event === "issues") {
      return handleIssue(body);
    }

    return NextResponse.json({ message: "Event not handled" });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}

async function handlePullRequest(payload: Record<string, unknown>) {
  const action = payload.action as string;
  const pr = payload.pull_request as Record<string, unknown>;

  if (action !== "closed" || !(pr.merged as boolean)) {
    return NextResponse.json({ message: "PR not merged, skipping" });
  }

  const prUser = pr.user as Record<string, unknown>;
  const githubId = String(prUser.id);
  const repo = payload.repository as Record<string, unknown>;

  // Find user
  const user = await prisma.user.findUnique({
    where: { githubId },
  });

  if (!user) {
    return NextResponse.json({ message: "User not registered" });
  }

  // Find project
  const project = await prisma.project.findUnique({
    where: { repoUrl: (repo.html_url as string) },
  });

  if (!project) {
    return NextResponse.json({ message: "Project not registered" });
  }

  // Determine difficulty from labels
  const labels = (pr.labels as Array<{ name: string }>) || [];
  let difficulty = "easy";
  let basePoints = POINT_VALUES.easy;

  for (const label of labels) {
    const name = label.name.toLowerCase();
    if (name.includes("hard") || name.includes("difficult")) {
      difficulty = "hard";
      basePoints = project.hardPoints;
      break;
    }
    if (name.includes("medium") || name.includes("moderate")) {
      difficulty = "medium";
      basePoints = project.mediumPoints;
      break;
    }
  }

  // Anti-spam: Check PR quality
  const body_text = (pr.body as string) || "";
  const changedFiles = (pr.changed_files as number) || 0;

  if (body_text.length < 10 && changedFiles < 2) {
    return NextResponse.json({ message: "PR flagged as potential spam, manual review required" });
  }

  // Calculate XP with streak multiplier
  const xpEarned = calculateXp(basePoints, user.currentStreak);

  // Record contribution
  await prisma.contribution.create({
    data: {
      userId: user.id,
      projectId: project.id,
      prNumber: pr.number as number,
      prUrl: pr.html_url as string,
      prTitle: pr.title as string,
      contributionType: "pr_merge",
      xpEarned,
      difficulty,
      status: "approved",
    },
  });

  // Update user XP and level
  const newTotalXp = user.totalXp + xpEarned;
  const newLevel = getLevelInfo(newTotalXp).level;

  await prisma.user.update({
    where: { id: user.id },
    data: {
      totalXp: newTotalXp,
      level: newLevel,
    },
  });

  return NextResponse.json({
    message: "Contribution recorded",
    xpEarned,
    newTotalXp,
    newLevel,
  });
}

async function handleIssue(payload: Record<string, unknown>) {
  const action = payload.action as string;
  const issue = payload.issue as Record<string, unknown>;
  const repo = payload.repository as Record<string, unknown>;

  if (action !== "opened" && action !== "labeled") {
    return NextResponse.json({ message: "Issue event not relevant" });
  }

  // Find project
  const project = await prisma.project.findUnique({
    where: { repoUrl: (repo.html_url as string) },
  });

  if (!project) {
    return NextResponse.json({ message: "Project not registered" });
  }

  // Check labels for quest creation
  const labels = (issue.labels as Array<{ name: string }>) || [];
  const isQuest = labels.some(
    (l) =>
      l.name.toLowerCase().includes("good-first-issue") ||
      l.name.toLowerCase().includes("help-wanted") ||
      l.name.toLowerCase().includes("quest")
  );

  if (!isQuest) {
    return NextResponse.json({ message: "Issue is not a quest" });
  }

  // Determine difficulty
  let difficulty = "easy";
  let points = project.easyPoints;

  for (const label of labels) {
    const name = label.name.toLowerCase();
    if (name.includes("hard")) {
      difficulty = "hard";
      points = project.hardPoints;
      break;
    }
    if (name.includes("medium") || name.includes("help-wanted")) {
      difficulty = "medium";
      points = project.mediumPoints;
      break;
    }
  }

  // Create or update quest
  await prisma.quest.upsert({
    where: {
      id: `github-${issue.id}`,
    },
    update: {
      title: issue.title as string,
      description: (issue.body as string)?.slice(0, 500) || "",
      difficulty,
      points,
    },
    create: {
      id: `github-${issue.id}`,
      projectId: project.id,
      githubIssueId: issue.id as number,
      issueNumber: issue.number as number,
      title: issue.title as string,
      description: (issue.body as string)?.slice(0, 500) || "",
      difficulty,
      points,
      status: "available",
    },
  });

  return NextResponse.json({ message: "Quest synced from issue" });
}

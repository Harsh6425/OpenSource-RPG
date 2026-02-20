import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const difficulty = searchParams.get("difficulty");
    const status = searchParams.get("status");
    const projectId = searchParams.get("projectId");

    const where: Record<string, unknown> = {};
    if (difficulty && difficulty !== "all") where.difficulty = difficulty;
    if (status && status !== "all") where.status = status;
    if (projectId) where.projectId = projectId;

    const quests = await prisma.quest.findMany({
      where,
      include: {
        project: { select: { name: true } },
        claimedBy: { select: { username: true, name: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ quests });
  } catch (error) {
    console.error("Failed to fetch quests:", error);
    return NextResponse.json(
      { error: "Failed to fetch quests" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { questId, userId } = body;

    // Claim a quest
    const quest = await prisma.quest.update({
      where: { id: questId },
      data: {
        status: "claimed",
        claimedById: userId,
        claimedAt: new Date(),
      },
    });

    return NextResponse.json({ quest });
  } catch (error) {
    console.error("Failed to claim quest:", error);
    return NextResponse.json(
      { error: "Failed to claim quest" },
      { status: 500 }
    );
  }
}

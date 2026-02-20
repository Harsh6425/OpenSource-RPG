import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      where: { isActive: true },
      include: {
        _count: {
          select: {
            quests: true,
            contributions: true,
          },
        },
        admin: {
          select: { name: true, username: true },
        },
      },
      orderBy: { name: "asc" },
    });
    return NextResponse.json({ projects });
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, repoUrl, adminId, seasonId } = body;

    // Parse owner and repo from URL
    const urlParts = repoUrl.replace("https://github.com/", "").split("/");
    const repoOwner = urlParts[0];
    const repoName = urlParts[1];

    const project = await prisma.project.create({
      data: {
        name,
        repoUrl,
        repoOwner,
        repoName,
        adminId,
        seasonId,
      },
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    console.error("Failed to create project:", error);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}

import { NextResponse, NextRequest } from "next/server";

import { connectDB } from "@/dbConfig/dbConfig";
import { ProjectModel } from "@/models/Project";

import { isAdmin } from "@/lib/auth";
import { projectCreateSchema } from "@/lib/contentValidation";
import { revalidateContent } from "@/lib/revalidateContent";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// CREATE PROJECT

export async function POST(req: NextRequest) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => null);

    const parsed = projectCreateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid project data",
          details: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    await connectDB();

    const project = await ProjectModel.create(
      parsed.data
    );

    revalidateContent("project", [project.slug]);

    return NextResponse.json(
      {
        success: true,
        data: project,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Failed to create project:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create project",
      },
      { status: 500 }
    );
  }
}

// GET PROJECTS

export async function GET(req: NextRequest) {
  try {
    const showAll =
      req.nextUrl.searchParams.get("all") === "true";

    // Only administrators can retrieve drafts.

    if (showAll && !(await isAdmin())) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const limitParams =
      req.nextUrl.searchParams.get("limit");

    const requestedLimit = Number(limitParams ?? 50);

    const limit = Number.isFinite(requestedLimit)
      ? Math.min(
          50,
          Math.max(1, Math.floor(requestedLimit))
        )
      : 50;

    const filter = showAll
      ? {}
      : { published: true };

    await connectDB();

    const projects = await ProjectModel.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .limit(limit)
      .lean();

    return NextResponse.json(
      {
        success: true,
        count: projects.length,
        data: projects,
      },
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );

  } catch (error) {
    console.error("Failed to fetch projects:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch projects",
      },
      { status: 500 }
    );
  }
}
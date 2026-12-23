import { NextResponse } from "next/server";

import { ProjectModel } from "@/models/Project";
import { connectDB } from "@/dbConfig/dbConfig";

import { isAdmin } from "@/lib/auth";
import { getProject } from "@/lib/project";

import { projectUpdateSchema } from "@/lib/contentValidation";
import { revalidateContent } from "@/lib/revalidateContent";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

// GET PROJECT

export async function GET(
  _req: Request,
  { params }: RouteContext
) {
  try {
    const { slug } = await params;

    const project = await getProject(slug);

    if (!project) {
      return NextResponse.json(
        {
          success: false,
          error: "Project not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: project,
    });

  } catch (error) {
    console.error("Failed to retrieve project:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to retrieve project",
      },
      { status: 500 }
    );
  }
}

// UPDATE PROJECT

export async function PUT(
  req: Request,
  { params }: RouteContext
) {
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

    const { slug } = await params;

    const body = await req.json().catch(() => null);

    const parsed = projectUpdateSchema.safeParse(body);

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

    if (Object.keys(parsed.data).length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "No update fields provided",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const updatedProject =
      await ProjectModel.findOneAndUpdate(
        { slug },
        { $set: parsed.data },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedProject) {
      return NextResponse.json(
        {
          success: false,
          error: "Project not found",
        },
        { status: 404 }
      );
    }

    revalidateContent("project", [
      slug,
      updatedProject.slug,
    ]);

    return NextResponse.json({
      success: true,
      data: updatedProject,
    });

  } catch (error) {
    console.error("Failed to update project:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to update project",
      },
      { status: 500 }
    );
  }
}

// DELETE PROJECT

export async function DELETE(
  _req: Request,
  { params }: RouteContext
) {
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

    const { slug } = await params;

    await connectDB();

    const deletedProject =
      await ProjectModel.findOneAndDelete({
        slug,
      });

    if (!deletedProject) {
      return NextResponse.json(
        {
          success: false,
          error: "Project not found",
        },
        { status: 404 }
      );
    }

    revalidateContent("project", [slug]);

    return NextResponse.json({
      success: true,
      message: "Project deleted successfully",
    });

  } catch (error) {
    console.error("Failed to delete project:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete project",
      },
      { status: 500 }
    );
  }
}
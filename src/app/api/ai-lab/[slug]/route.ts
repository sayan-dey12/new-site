import { NextResponse } from "next/server";

import { AIElementModel } from "@/models/AiLab";
import { connectDB } from "@/dbConfig/dbConfig";

import { isAdmin } from "@/lib/auth";
import { getAI } from "@/lib/ai-lab";

import { aiUpdateSchema } from "@/lib/contentValidation";
import { revalidateContent } from "@/lib/revalidateContent";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

// GET AI ELEMENT

export async function GET(
  _req: Request,
  { params }: RouteContext
) {
  try {
    const { slug } = await params;

    const aiElement = await getAI(slug);

    if (!aiElement) {
      return NextResponse.json(
        {
          success: false,
          error: "AI element not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: aiElement,
    });

  } catch (error) {
    console.error("Failed to retrieve AI element:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to retrieve AI element",
      },
      { status: 500 }
    );
  }
}

// UPDATE AI ELEMENT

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

    const parsed = aiUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid AI element data",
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

    const updatedAIElement =
      await AIElementModel.findOneAndUpdate(
        { slug },
        { $set: parsed.data },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedAIElement) {
      return NextResponse.json(
        {
          success: false,
          error: "AI element not found",
        },
        { status: 404 }
      );
    }

    revalidateContent("ai-lab", [
      slug,
      updatedAIElement.slug,
    ]);

    return NextResponse.json({
      success: true,
      data: updatedAIElement,
    });

  } catch (error) {
    console.error("Failed to update AI element:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to update AI element",
      },
      { status: 500 }
    );
  }
}

// DELETE AI ELEMENT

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

    const deletedAIElement =
      await AIElementModel.findOneAndDelete({
        slug,
      });

    if (!deletedAIElement) {
      return NextResponse.json(
        {
          success: false,
          error: "AI element not found",
        },
        { status: 404 }
      );
    }

    revalidateContent("ai-lab", [slug]);

    return NextResponse.json({
      success: true,
      message: "AI element deleted successfully",
    });

  } catch (error) {
    console.error("Failed to delete AI element:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete AI element",
      },
      { status: 500 }
    );
  }
}
import { NextResponse, NextRequest } from "next/server";

import { connectDB } from "@/dbConfig/dbConfig";
import { AIElementModel } from "@/models/AiLab";

import { isAdmin } from "@/lib/auth";
import { aiCreateSchema } from "@/lib/contentValidation";
import { revalidateContent } from "@/lib/revalidateContent";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// CREATE AI ELEMENT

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

    const parsed = aiCreateSchema.safeParse(body);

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

    await connectDB();

    const aiElement =
      await AIElementModel.create(parsed.data);

    revalidateContent("ai-lab", [aiElement.slug]);

    return NextResponse.json(
      {
        success: true,
        data: aiElement,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Failed to create AI element:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create AI element",
      },
      { status: 500 }
    );
  }
}

// GET AI ELEMENTS

export async function GET(req: NextRequest) {
  try {
    const showAll =
      req.nextUrl.searchParams.get("all") === "true";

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

    const aiElements =
      await AIElementModel.find(filter)
        .sort({ createdAt: -1, _id: -1 })
        .limit(limit)
        .lean();

    return NextResponse.json(
      {
        success: true,
        count: aiElements.length,
        data: aiElements,
      },
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );

  } catch (error) {
    console.error("Failed to fetch AI elements:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch AI elements",
      },
      { status: 500 }
    );
  }
}
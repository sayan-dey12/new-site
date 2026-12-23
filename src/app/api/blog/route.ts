import { NextResponse, NextRequest } from "next/server";

import { connectDB } from "@/dbConfig/dbConfig";
import { BlogModel } from "@/models/Blog";

import { calculateReadingTime } from "@/lib/ReadingTime";
import { blogCreateSchema } from "@/lib/contentValidation";
import { revalidateContent } from "@/lib/revalidateContent";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// CREATE BLOG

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

    const parsed = blogCreateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid blog data",
          details: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    await connectDB();

    const readingTime = calculateReadingTime(
      parsed.data.content
    );

    const blog = await BlogModel.create({
      ...parsed.data,
      readingTime,
    });

    revalidateContent("blog", [blog.slug]);

    return NextResponse.json(
      {
        success: true,
        data: blog,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Failed to create blog:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create blog",
      },
      { status: 500 }
    );
  }
}

// GET BLOGS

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

    const blogs = await BlogModel.find(filter)
      .select(
        "_id title slug excerpt cover createdAt readingTime catagory tags featured published authorName"
      )
      .sort({ createdAt: -1, _id: -1 })
      .limit(limit)
      .lean();

    return NextResponse.json(
      {
        success: true,
        count: blogs.length,
        data: blogs,
      },
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );

  } catch (error) {
    console.error("Failed to fetch blogs:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch blogs",
      },
      { status: 500 }
    );
  }
}
import { NextResponse } from "next/server";

import { BlogModel } from "@/models/Blog";
import { connectDB } from "@/dbConfig/dbConfig";

import { isAdmin } from "@/lib/auth";
import { getBlog } from "@/lib/blog";

import { blogUpdateSchema } from "@/lib/contentValidation";
import { revalidateContent } from "@/lib/revalidateContent";
import { calculateReadingTime } from "@/lib/ReadingTime";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

// GET BLOG

export async function GET(
  _req: Request,
  { params }: RouteContext
) {
  try {
    const { slug } = await params;

    const blog = await getBlog(slug);

    if (!blog) {
      return NextResponse.json(
        {
          success: false,
          error: "Blog not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: blog,
    });

  } catch (error) {
    console.error("Failed to retrieve blog:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to retrieve blog",
      },
      { status: 500 }
    );
  }
}

// UPDATE BLOG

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

    const parsed = blogUpdateSchema.safeParse(body);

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

    const updates = {
      ...parsed.data,

      ...(parsed.data.content !== undefined
        ? {
            readingTime: calculateReadingTime(
              parsed.data.content
            ),
          }
        : {}),
    };

    const updatedBlog =
      await BlogModel.findOneAndUpdate(
        { slug },
        { $set: updates },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedBlog) {
      return NextResponse.json(
        {
          success: false,
          error: "Blog not found",
        },
        { status: 404 }
      );
    }

    revalidateContent("blog", [
      slug,
      updatedBlog.slug,
    ]);

    return NextResponse.json({
      success: true,
      data: updatedBlog,
    });

  } catch (error) {
    console.error("Failed to update blog:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to update blog",
      },
      { status: 500 }
    );
  }
}

// DELETE BLOG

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

    const deletedBlog =
      await BlogModel.findOneAndDelete({
        slug,
      });

    if (!deletedBlog) {
      return NextResponse.json(
        {
          success: false,
          error: "Blog not found",
        },
        { status: 404 }
      );
    }

    revalidateContent("blog", [slug]);

    return NextResponse.json({
      success: true,
      message: "Blog deleted successfully",
    });

  } catch (error) {
    console.error("Failed to delete blog:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete blog",
      },
      { status: 500 }
    );
  }
}
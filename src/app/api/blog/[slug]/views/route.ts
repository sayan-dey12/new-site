import { NextResponse } from "next/server";

import { connectDB } from "@/dbConfig/dbConfig";

import { BlogModel } from "@/models/Blog";

export const dynamic = "force-dynamic";

import { isAdmin } from "@/lib/auth";

export async function POST(
  _req: Request,
  { params }: {
    params: Promise<{ slug: string }>
  }
) {
  try {

    if (await isAdmin()) {
      return NextResponse.json({
        success: true,
        tracked: false,
      });
    }

    const { slug } = await params;

    await connectDB();

    const blog = await BlogModel.findOneAndUpdate(
      {
        slug,
        published: true,
      },
      {
        $inc: { views: 1 },
      },
      {
        new: true,
        timestamps: false,
      }
    )
      .select("views")
      .lean();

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
      views: blog.views ?? 0,
    });

  } catch (error) {

    console.error(
      "Failed to update blog views:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to update views",
      },
      { status: 500 }
    );
  }
}
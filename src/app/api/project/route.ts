import { NextResponse , NextRequest } from "next/server";
import { connectDB } from "@/dbConfig/dbConfig";
import { ProjectModel } from "@/models/Project";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";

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

    await connectDB();

    const body = await req.json();

    const project = await ProjectModel.create({
      ...body,
    });

    revalidatePath("/projects");
    revalidatePath("/");

    return NextResponse.json(
      {
        success: true,
        data: project,
      },
      {
        status: 201,
      }
    );

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create a project",
      },
      {
        status: 500,
      }
    );
  }
}


export async function GET( req: NextRequest){
    try {
        await connectDB()

        const limitParams = req.nextUrl.searchParams.get("limit");
        const showAll = req.nextUrl.searchParams.get("all");
        const filter = showAll === "true" ? {} : { published: true}
        const limit = Math.min(parseInt(limitParams || "50"), 50);
        const projects = await ProjectModel.find( filter )
            .sort({ createdAt: -1 })
            .limit(limit);
        return NextResponse.json({
            success: true,
            count: projects.length,
            data: projects,
        });     
    } catch (error) {
        console.error(error)
        return NextResponse.json(
        {
            success: false,
            error: "Failed to fetch projects",
        },
        { status: 500 }
        );
    }
}
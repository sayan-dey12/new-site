import { NextResponse , NextRequest } from "next/server";
import { connectDB } from "@/dbConfig/dbConfig";
import { AIElementModel } from "@/models/AiLab";

import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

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

    const aiElement = await AIElementModel.create({
      ...body,
    });

    revalidatePath("/ai-lab");
    revalidatePath("/");

    return NextResponse.json(
      {
        success: true,
        data: aiElement,
      },
      { status: 201 }
    );

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create the AI element",
      },
      { status: 500 }
    );

  }
}

export async function GET( req: NextRequest){
    try {
        await connectDB()

        const limitParams =
        req.nextUrl.searchParams.get("limit");

        const requestedLimit = Number(
            limitParams ?? 50
        );

        const limit = Number.isFinite(requestedLimit)
            ? Math.min(
                50,
                Math.max(1, Math.floor(requestedLimit))
            )
            : 50;
        const showAll = req.nextUrl.searchParams.get("all");
        if (
          showAll === "true" &&
          !(await isAdmin())
        ) {
          return NextResponse.json(
            {
              success: false,
              error: "Unauthorized",
            },
            { status: 401 }
          );
        }
        const filter = showAll === "true" ? {} : { published: true}
        const aiElement = await AIElementModel.find(filter)
            .sort({ createdAt: -1, _id: -1 })
            .limit(limit)
            .lean();
        return NextResponse.json({
            success: true,
            count: aiElement.length,
            data: aiElement,
        });     
    } catch (error) {
        console.log(error);
        return NextResponse.json(
        {
            success: false,
            error: "Failed to fetch projects",
        },
        { status: 500 }
        );
    }
}
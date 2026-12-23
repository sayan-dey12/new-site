import { AIElementModel } from "@/models/AiLab";
import { connectDB } from "@/dbConfig/dbConfig";
import { NextResponse } from "next/server";

import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

import { getAI } from "@/lib/ai-lab";

export async function GET(
  _req: Request,
  { params }: {
    params: Promise<{ slug: string }>
  }
) {
  try {

    const { slug } = await params;

    const aiElement = await getAI(slug);

    if (!aiElement) {
      return NextResponse.json(
        {
          success: false,
          error: "AI Element not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: aiElement,
    });

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to retrieve AI Element",
      },
      { status: 500 }
    );
  }
}

// export async function GET(req: Request , {params}:{params:Promise<{slug: string}>}){
//     try {
//         await connectDB();
//         const { slug } = await params;
//         const AIElement = await AIElementModel.findOneAndUpdate({slug} , {$inc: {views: 1}} , {new: true})
//         if(!AIElement){
//             return NextResponse.json({ 
//                 success: false,
//                 error: "AI Element not found" },
//                 { status: 404 })
//         }
//         return NextResponse.json(
//             {
//                 success: true,
//                 data: AIElement
//             },
//             {
//                 status: 200
//             }
//         )
//     } catch (error) {
//         console.error(error)
//         return NextResponse.json(
//             {
//                 success: false,
//                 error: "Error in finding the data"
//             },
//             {status: 500}
//         )
//     }
// }


export async function PUT(req: Request , {params}:{params:Promise<{slug: string}>}){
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
        const { slug } = await params;
        const body = await req.json();
        const updatedAIElement =
        await AIElementModel.findOneAndUpdate(
            { slug },
            body,
            {
            new: true,
            runValidators: true,
            }
        );
        if(!updatedAIElement){
            return NextResponse.json(
                {
                    success: false,
                    error: "AI Element not found"
                },
                { status: 404 }
            );
        }
        revalidatePath("/ai-lab");
        revalidatePath("/");
        revalidatePath(`/ai-lab/${slug}`);

        if (updatedAIElement.slug !== slug) {
        revalidatePath(
            `/ai-lab/${updatedAIElement.slug}`
        );
        }

        return NextResponse.json(
            {
                success: true,
                data: updatedAIElement
            },
            { status: 200 }
        );
    } catch (error) {
        console.error(error)
        return NextResponse.json(
            {
                success: false,
                error: "Failed to update AI Element"
            },
            { status: 500 }
        );
        
    }
}


export async function DELETE(req: Request,{ params }: { params: Promise<{ slug: string }> }) {
  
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
        await connectDB()

        const { slug } = await params;
        const deletedAIElement = await AIElementModel.findOneAndDelete({slug: slug});
        if (!deletedAIElement) {
        return NextResponse.json(
            {
            success: false,
            error: "AI Element not found",
            },
            { status: 404 }
        )
        }
        revalidatePath("/ai-lab");
        revalidatePath("/");
        revalidatePath(`/ai-lab/${slug}`);
        return NextResponse.json(
        {
            success: true,
            message: "AI Element deleted successfully",
        },
        { status: 200 }
        )
  } catch (error) {
        console.error(error)
        return NextResponse.json(
        {
            success: false,
            error: "Failed to delete AI Element",
        },
        { status: 500 }
        )
    }
}
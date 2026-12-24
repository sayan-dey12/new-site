import { NextResponse } from "next/server";

import { isAdmin } from "@/lib/auth";
import { getAdminContacts } from "@/lib/contacts";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {

  try {

    if (!(await isAdmin())) {

      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 401,
          headers: {
            "Cache-Control": "private, no-store",
          },
        }
      );

    }

    const contacts = await getAdminContacts();

    return NextResponse.json(
      {
        success: true,
        count: contacts.length,
        data: contacts,
      },
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );

  } catch (error) {

    console.error("Failed to fetch contacts:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch contacts",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );

  }
}
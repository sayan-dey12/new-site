import "server-only";

import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function isAdmin(): Promise<boolean> {

  const cookieStore = await cookies();

  const token = cookieStore.get("admin-token")?.value;

  if (!token) return false;

  try {

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as { role: string };

    return decoded.role === "admin";

  } catch {
    return false;
  }
}
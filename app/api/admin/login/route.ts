import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
import {
  ADMIN_COOKIE,
  getAdminToken,
  isValidAdminPassword,
} from "@/lib/admin-auth";
import { adminLoginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const token = getAdminToken();

    if (!token || !process.env.ADMIN_PASSWORD) {
      return NextResponse.json(
        { message: "ADMIN_PASSWORD is not configured." },
        { status: 503 },
      );
    }

    const body = await request.json();
    const data = adminLoginSchema.parse(body);

    if (!isValidAdminPassword(data.password)) {
      return NextResponse.json(
        { message: "Invalid admin password." },
        { status: 401 },
      );
    }

    const cookieStore = await cookies();
    cookieStore.set(ADMIN_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/admin",
      maxAge: 60 * 60 * 4,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { message: "Password is required." },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { message: "Invalid JSON payload." },
      { status: 400 },
    );
  }
}

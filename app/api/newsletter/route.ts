import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { newsletterSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = newsletterSchema.parse(body);
    const supabase = getSupabaseAdmin();

    const { data: inserted, error } = await supabase
      .from("newsletter_signups")
      .insert({ email: data.email })
      .select("id")
      .single();

    if (error) {
      return NextResponse.json(
        { message: "Unable to store newsletter signup." },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true, id: inserted.id }, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      const fieldErrors = error.flatten().fieldErrors as Record<
        string,
        string[] | undefined
      >;

      return NextResponse.json(
        {
          message:
            fieldErrors.email?.[0] ?? "Enter a valid email address.",
        },
        { status: 400 },
      );
    }

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { message: "Invalid JSON payload." },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { message: "Supabase is not configured on the server." },
      { status: 503 },
    );
  }
}

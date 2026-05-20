import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { productInquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = productInquirySchema.parse(body);
    const supabase = getSupabaseAdmin();

    const { data: inserted, error } = await supabase
      .from("product_inquiries")
      .insert({
        full_name: data.fullName,
        email: data.email,
        phone: data.phone || null,
        inquiry_type: data.inquiryType,
        customer_type: data.customerType,
        message: data.message,
      })
      .select("id")
      .single();

    if (error) {
      return NextResponse.json(
        { message: "Unable to store inquiry." },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true, id: inserted.id }, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          message: "Check the highlighted fields.",
          errors: toFieldErrors(error.flatten().fieldErrors),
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

function toFieldErrors(fieldErrors: Record<string, string[] | undefined>) {
  return Object.fromEntries(
    Object.entries(fieldErrors).map(([key, value]) => [key, value?.[0] ?? ""]),
  );
}

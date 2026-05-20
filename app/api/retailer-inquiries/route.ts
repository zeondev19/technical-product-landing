import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { retailerInquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = retailerInquirySchema.parse(body);
    const supabase = getSupabaseAdmin();

    const { data: inserted, error } = await supabase
      .from("retailer_inquiries")
      .insert({
        business_name: data.businessName,
        contact_name: data.contactName,
        email: data.email,
        phone: data.phone || null,
        location: data.location || null,
        estimated_volume: data.estimatedVolume || null,
        message: data.message || null,
      })
      .select("id")
      .single();

    if (error) {
      return NextResponse.json(
        { message: "Unable to store retailer inquiry." },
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

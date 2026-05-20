import { cookies } from "next/headers";
import AdminLeadsTable from "@/components/AdminLeadsTable";
import AdminLoginForm from "@/components/AdminLoginForm";
import AdminLogoutButton from "@/components/AdminLogoutButton";
import {
  ADMIN_COOKIE,
  isAdminPasswordConfigured,
  isValidAdminToken,
} from "@/lib/admin-auth";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const adminConfigured = isAdminPasswordConfigured();
  const supabaseConfigured = isSupabaseConfigured();

  if (!adminConfigured) {
    return (
      <AdminShell title="Admin setup required">
        <div className="mx-auto max-w-2xl rounded-lg border border-amber-200 bg-amber-50 p-6 text-amber-900">
          <h2 className="text-xl font-semibold">Set ADMIN_PASSWORD first</h2>
          <p className="mt-3 text-sm leading-6">
            Add ADMIN_PASSWORD to your local environment and Vercel project
            settings before exposing the admin page. The dashboard will not show
            inquiry data while this value is missing.
          </p>
        </div>
      </AdminShell>
    );
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;

  if (!isValidAdminToken(token)) {
    return (
      <AdminShell title="Protected inquiry dashboard">
        <AdminLoginForm />
      </AdminShell>
    );
  }

  if (!supabaseConfigured) {
    return (
      <AdminShell title="Supabase setup required">
        <div className="mx-auto max-w-2xl rounded-lg border border-amber-200 bg-amber-50 p-6 text-amber-900">
          <h2 className="text-xl font-semibold">Add Supabase server keys</h2>
          <p className="mt-3 text-sm leading-6">
            NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required
            for the admin dashboard to read inquiries server-side.
          </p>
        </div>
      </AdminShell>
    );
  }

  const supabase = getSupabaseAdmin();
  const [productResult, retailerResult] = await Promise.all([
    supabase
      .from("product_inquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100),
    supabase
      .from("retailer_inquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100),
  ]);

  if (productResult.error || retailerResult.error) {
    return (
      <AdminShell title="Inquiry dashboard">
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-800">
          <h2 className="text-xl font-semibold">Could not load inquiries</h2>
          <p className="mt-3 text-sm leading-6">
            Confirm the Supabase schema has been run and the service role key is
            available only on the server.
          </p>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell title="Inquiry dashboard" showLogout>
      <AdminLeadsTable
        productInquiries={productResult.data ?? []}
        retailerInquiries={retailerResult.data ?? []}
      />
    </AdminShell>
  );
}

function AdminShell({
  title,
  showLogout = false,
  children,
}: {
  title: string;
  showLogout?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-600">
              This admin page uses a password-backed HTTP-only cookie and reads
              inquiry data only from server code.
            </p>
          </div>
          {showLogout ? <AdminLogoutButton /> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

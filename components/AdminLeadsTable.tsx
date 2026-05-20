type ProductInquiry = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  inquiry_type: string;
  customer_type: string;
  message: string;
  created_at: string;
};

type RetailerInquiry = {
  id: string;
  business_name: string;
  contact_name: string;
  email: string;
  phone: string | null;
  location: string | null;
  estimated_volume: string | null;
  message: string | null;
  created_at: string;
};

type AdminLeadsTableProps = {
  productInquiries: ProductInquiry[];
  retailerInquiries: RetailerInquiry[];
};

export default function AdminLeadsTable({
  productInquiries,
  retailerInquiries,
}: AdminLeadsTableProps) {
  return (
    <div className="grid gap-8">
      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
              Product inquiries
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Leads submitted through the main inquiry form.
            </p>
          </div>
          <span className="rounded-lg bg-cyan-50 px-3 py-1 text-sm font-semibold text-cyan-800">
            {productInquiries.length}
          </span>
        </div>
        <TableShell
          emptyText="No product inquiries yet."
          headers={["Name", "Email", "Type", "Customer", "Message", "Date"]}
          hasRows={productInquiries.length > 0}
        >
          {productInquiries.map((lead) => (
            <tr key={lead.id} className="align-top">
              <td className="px-4 py-4 text-sm font-medium text-slate-950">
                {lead.full_name}
              </td>
              <td className="px-4 py-4 text-sm text-slate-600">{lead.email}</td>
              <td className="px-4 py-4 text-sm text-slate-600">
                {lead.inquiry_type}
              </td>
              <td className="px-4 py-4 text-sm text-slate-600">
                {lead.customer_type}
              </td>
              <td className="max-w-md px-4 py-4 text-sm leading-6 text-slate-600">
                {lead.message}
              </td>
              <td className="px-4 py-4 text-sm text-slate-500">
                {formatDate(lead.created_at)}
              </td>
            </tr>
          ))}
        </TableShell>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
              Retailer inquiries
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Leads submitted by stores, distributors, and channel partners.
            </p>
          </div>
          <span className="rounded-lg bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-800">
            {retailerInquiries.length}
          </span>
        </div>
        <TableShell
          emptyText="No retailer inquiries yet."
          headers={["Business", "Contact", "Email", "Location", "Volume", "Date"]}
          hasRows={retailerInquiries.length > 0}
        >
          {retailerInquiries.map((lead) => (
            <tr key={lead.id} className="align-top">
              <td className="px-4 py-4 text-sm font-medium text-slate-950">
                {lead.business_name}
              </td>
              <td className="px-4 py-4 text-sm text-slate-600">
                {lead.contact_name}
              </td>
              <td className="px-4 py-4 text-sm text-slate-600">{lead.email}</td>
              <td className="px-4 py-4 text-sm text-slate-600">
                {lead.location || "-"}
              </td>
              <td className="px-4 py-4 text-sm text-slate-600">
                {lead.estimated_volume || "-"}
              </td>
              <td className="px-4 py-4 text-sm text-slate-500">
                {formatDate(lead.created_at)}
              </td>
            </tr>
          ))}
        </TableShell>
      </section>
    </div>
  );
}

function TableShell({
  headers,
  emptyText,
  hasRows,
  children,
}: {
  headers: string[];
  emptyText: string;
  hasRows: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-[900px] divide-y divide-slate-200 text-left">
          <thead className="bg-slate-50">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">{children}</tbody>
        </table>
      </div>
      {!hasRows ? (
        <div className="border-t border-slate-100 px-4 py-8 text-center text-sm text-slate-500">
          {emptyText}
        </div>
      ) : null}
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

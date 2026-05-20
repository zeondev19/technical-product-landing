import { BarChart3, Boxes, PackageCheck, Store } from "lucide-react";
import RetailerInquiryForm from "@/components/RetailerInquiryForm";

export default function RetailersPage() {
  return (
    <>
      <section className="bg-white px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <h1 className="text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
              A small kitchen upgrade with a retail-ready story.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              AquaFlow Snap gives hardware stores and distributors a simple
              shelf story: a small faucet-tip upgrade that addresses a visible
              kitchen problem without a full faucet replacement.
            </p>
          </div>
          <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white shadow-xl shadow-slate-950/20">
            <p className="text-sm font-semibold text-cyan-300">
              Retail opportunity
            </p>
            <div className="mt-6 grid gap-4">
              {[
                "Compact shelf footprint",
                "Simple installation message",
                "Clear customer problem",
                "Useful add-on near faucet parts and sink tools",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-slate-50">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Why retailers may want this type of product
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The website frames the product as a low-complexity upgrade with a
              clear customer problem, visible benefit, and easy aisle placement.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Easy to explain",
                text: "Less splash and smoother flow are benefits customers understand quickly.",
                icon: Store,
              },
              {
                title: "Small package",
                text: "A compact accessory can fit near faucet aerators, sink tools, or kitchen repair parts.",
                icon: PackageCheck,
              },
              {
                title: "Repeat category",
                text: "Faucet-end parts wear, clog, or get replaced during kitchen refreshes.",
                icon: Boxes,
              },
              {
                title: "Inquiry focused",
                text: "Bulk interest can be routed to a dedicated retail inquiry path instead of a consumer checkout.",
                icon: BarChart3,
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
              >
                <item.icon className="size-8 text-cyan-700" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Benefits for stores and distributors
            </h2>
            <div className="mt-6 grid gap-4">
              {[
                "Customer-friendly product education reduces aisle confusion.",
                "Spec and compatibility sections support buyer due diligence.",
                "Bulk inquiry capture separates retail conversations from homeowner questions.",
                "The page supports distributor evaluation without requiring a full ecommerce flow.",
              ].map((item) => (
                <p
                  key={item}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Bulk inquiry
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              This form is designed for retailers, distributors, and channel
              partners who need pricing, volume, packaging, or territory
              information before carrying a new kitchen accessory.
            </p>
            <div className="mt-8">
              <RetailerInquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

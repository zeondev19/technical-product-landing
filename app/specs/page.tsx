import Link from "next/link";
import { Download, Ruler, ShieldCheck, Wrench } from "lucide-react";
import ComparisonTable from "@/components/ComparisonTable";
import CTASection from "@/components/CTASection";
import SpecsTable from "@/components/SpecsTable";
import { specs } from "@/lib/constants";

export default function SpecsPage() {
  return (
    <>
      <section className="bg-white px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
            Product specs written for retail evaluation.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Give customers and retail buyers enough technical context to
            understand fit, materials, maintenance, and product positioning
            without turning the page into a dense manual.
          </p>
        </div>
      </section>

      <section className="section-pad bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Technical specification table
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The table keeps technical details scannable for shoppers,
              contractors, and retail buyers who need to answer fit questions
              before requesting more information.
            </p>
          </div>
          <SpecsTable rows={specs} />
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            {
              title: "Materials",
              text: "Brushed stainless, acetal, and silicone callouts help customers understand why the unit suits daily wet-area use.",
              icon: ShieldCheck,
            },
            {
              title: "Compatibility",
              text: "Customers are told to check for a removable faucet-tip aerator and match the adapter guide before installation.",
              icon: Wrench,
            },
            {
              title: "Dimensions",
              text: "Compact dimensions support quick fit decisions for drawers, shelf displays, and faucet-tip clearance.",
              icon: Ruler,
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
            >
              <item.icon className="size-8 text-cyan-700" aria-hidden="true" />
              <h2 className="mt-5 text-xl font-semibold text-slate-950">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad bg-cyan-50/70">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Installation requirements
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-700">
              The product story stays simple and responsible: the faucet must
              have a removable compatible aerator, the gasket should sit evenly,
              and the unit should be hand-tightened.
            </p>
            <Link
              href="/downloads/aquaflow-snap-spec-sheet.txt"
              download
              className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-slate-950 px-6 text-sm font-semibold text-white transition hover:bg-cyan-700"
            >
              <Download className="size-4" aria-hidden="true" />
              Download spec sheet
            </Link>
          </div>
          <div className="grid gap-4">
            {[
              "Removable faucet-end aerator",
              "Compatible thread direction or adapter",
              "Clean gasket seat before installation",
              "No wiring, battery, app, sealant, or full faucet replacement",
            ].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-cyan-100 bg-white p-5 text-sm font-semibold text-slate-800 shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Product comparison
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Comparison tables help technical products become easier buying
              decisions by showing the difference in customer language.
            </p>
          </div>
          <ComparisonTable />
        </div>
      </section>

      <CTASection
        title="Have compatibility questions before placing a retail inquiry?"
        description="Give buyers a clear path to ask about fit, installation, bulk availability, and retail materials."
        primaryHref="/contact"
        primaryLabel="Ask a spec question"
      />
    </>
  );
}

import { CheckCircle2, Droplets, Filter, Wrench } from "lucide-react";
import CTASection from "@/components/CTASection";
import StepCard from "@/components/StepCard";
import { steps } from "@/lib/constants";

export default function HowItWorksPage() {
  return (
    <>
      <section className="bg-white px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
            A simple replacement path customers can understand.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            AquaFlow Snap is explained as a faucet-tip aerator replacement. The
            website avoids overcomplicating the install story: remove, check,
            twist, rinse.
          </p>
        </div>
      </section>

      <section className="section-pad bg-slate-50">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <StepCard key={step.step} {...step} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Technical flow diagram
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The diagram uses plain labels to show the path from faucet outlet
              to controlled stream. It communicates the product idea without
              asking non-technical shoppers to read engineering drawings.
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 shadow-xl shadow-slate-950/5">
            <div className="grid gap-4 md:grid-cols-4">
              {[
                {
                  title: "Faucet outlet",
                  text: "Existing threaded tip",
                  icon: Wrench,
                },
                {
                  title: "Gasket seal",
                  text: "Seats the unit evenly",
                  icon: CheckCircle2,
                },
                {
                  title: "Flow insert",
                  text: "Guides the stream",
                  icon: Filter,
                },
                {
                  title: "Smoother water",
                  text: "Less scattering at impact",
                  icon: Droplets,
                },
              ].map((node, index) => (
                <div key={node.title} className="relative">
                  <div className="rounded-lg border border-slate-200 bg-white p-5 text-center">
                    <div className="mx-auto flex size-12 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700">
                      <node.icon className="size-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-sm font-semibold text-slate-950">
                      {node.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-slate-500">
                      {node.text}
                    </p>
                  </div>
                  {index < 3 ? (
                    <div
                      className="absolute left-1/2 top-full h-4 w-px bg-cyan-300 md:left-full md:top-1/2 md:h-px md:w-4"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-cyan-50/70">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-lg border border-cyan-100 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                Before
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                An aging or basic aerator can produce a harsh, uneven stream.
                Water may scatter when it hits utensils, bowls, and the sink
                wall.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-2">
                {["Scatter", "Noise", "Mess"].map((label) => (
                  <span
                    key={label}
                    className="rounded-lg bg-red-50 px-3 py-2 text-center text-sm font-semibold text-red-700"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </article>

            <article className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                After
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                A controlled flow face helps organize the stream before it
                reaches dishes or produce. The result is easier rinsing and less
                cleanup around the sink.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-2">
                {["Control", "Rinse", "Clean"].map((label) => (
                  <span
                    key={label}
                    className="rounded-lg bg-emerald-50 px-3 py-2 text-center text-sm font-semibold text-emerald-700"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Maintenance notes
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Product pages for small hardware accessories should set practical
              expectations. These notes show the customer how to keep the unit
              working without making the product feel difficult.
            </p>
          </div>
          <div className="grid gap-4">
            {[
              "Rinse the removable screen if flow slows down.",
              "Check the gasket if water appears around the connection.",
              "Avoid overtightening; hand-tight installation is the main story.",
              "Use the adapter guide to confirm faucet compatibility before final installation.",
            ].map((note) => (
              <p
                key={note}
                className="flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700"
              >
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-cyan-700"
                  aria-hidden="true"
                />
                {note}
              </p>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Need to explain a technical product without losing customers?"
        description="This page turns a small faucet component into a clear customer journey: problem, installation, function, maintenance, and inquiry."
        primaryHref="/contact"
        primaryLabel="Ask about the product"
        secondaryHref="/specs"
        secondaryLabel="Check compatibility"
      />
    </>
  );
}

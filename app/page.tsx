import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleAlert, Droplets, Store, Wrench } from "lucide-react";
import BenefitCard from "@/components/BenefitCard";
import CTASection from "@/components/CTASection";
import FAQAccordion from "@/components/FAQAccordion";
import Hero from "@/components/Hero";
import ProductFeatureCard from "@/components/ProductFeatureCard";
import StepCard from "@/components/StepCard";
import {
  benefits,
  faqs,
  features,
  product,
  steps,
} from "@/lib/constants";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section-pad bg-slate-50">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              The faucet tip is small, but the daily frustration is not.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Many kitchens have a faucet stream that feels too harsh, too
              scattered, or too weak for everyday rinsing. AquaFlow Snap is
              positioned as a simple faucet-tip upgrade customers can
              understand without learning plumbing terminology.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Splashing around the sink",
                text: "A hard stream hits dishes and pan surfaces, sending water onto counters and sleeves.",
                icon: Droplets,
              },
              {
                title: "Uneven or weak flow",
                text: "Older aerators can clog or break up water inconsistently, making simple rinsing feel slower.",
                icon: CircleAlert,
              },
              {
                title: "Hard-to-explain replacement parts",
                text: "Retail shoppers often see faucet parts as technical instead of as a useful kitchen upgrade.",
                icon: Store,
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
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Replace one small part. Improve the way the whole sink feels.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The product replaces the faucet-end aerator with a flow face,
              gasket, and internal channel insert designed to organize water as
              it leaves the faucet. The customer benefit is direct: less mess,
              easier rinsing, and a cleaner sink experience.
            </p>
            <div className="mt-8 grid gap-4">
              {benefits.slice(0, 3).map((benefit) => (
                <BenefitCard key={benefit.title} {...benefit} />
              ))}
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 shadow-xl shadow-slate-950/5">
            <Image
              src="/images/aquaflow-snap-product.png"
              width={1200}
              height={900}
              alt="AquaFlow Snap faucet-tip product render"
              className="aspect-[4/3] rounded-[1.1rem] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section-pad bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Benefits customers understand before they reach the aisle.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Technical product pages need to explain what changes at the sink,
              not just list materials. These benefits connect the hardware to
              everyday kitchen moments.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="rounded-lg border border-white/10 bg-white/[0.04] p-6"
              >
                <benefit.icon
                  className="size-8 text-cyan-300"
                  aria-hidden="true"
                />
                <h3 className="mt-5 text-lg font-semibold">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Features that make the benefit believable.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The page links every technical detail to a customer outcome:
              better stream shape, simpler installation, easier maintenance,
              and a clearer retail story.
              </p>
            </div>
            <Link
              href="/product"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-200 px-5 text-sm font-semibold text-slate-900 transition hover:border-cyan-300 hover:text-cyan-700"
            >
              View product details
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.slice(0, 6).map((feature) => (
              <ProductFeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-cyan-50/70">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              How it works, in four simple steps.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-700">
              The installation story stays approachable: remove the old aerator,
              check fit, twist in the replacement, and run water to confirm the
              seal.
            </p>
            <Link
              href="/how-it-works"
              className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-slate-950 px-6 text-sm font-semibold text-white transition hover:bg-cyan-700"
            >
              Explore installation
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {steps.map((step) => (
              <StepCard key={step.step} {...step} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {["Old aerator", "AquaFlow Snap", "Cleaner sink use"].map(
                (label, index) => (
                  <div
                    key={label}
                    className="rounded-lg border border-slate-200 bg-white p-5 text-center"
                  >
                    <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-cyan-50 text-cyan-700">
                      {index === 0 ? (
                        <Droplets className="size-7" aria-hidden="true" />
                      ) : index === 1 ? (
                        <Wrench className="size-7" aria-hidden="true" />
                      ) : (
                        <Store className="size-7" aria-hidden="true" />
                      )}
                    </div>
                    <p className="mt-4 text-sm font-semibold text-slate-950">
                      {label}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-slate-500">
                      {index === 0
                        ? "Scattered stream and aging screen"
                        : index === 1
                          ? "Replacement unit with flow insert"
                          : "Steadier rinsing and simpler story"}
                    </p>
                  </div>
                ),
              )}
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Built for retail introduction, not a technical manual.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The page structure gives shoppers the practical answer first, then
              provides product details, fit notes, comparison points, and an
              inquiry path for retailers.
            </p>
            <Link
              href="/retailers"
              className="mt-7 inline-flex h-12 items-center justify-center rounded-lg bg-cyan-600 px-6 text-sm font-semibold text-white transition hover:bg-cyan-700"
            >
              View retailer opportunity
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad bg-slate-50">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                quote:
                  "The value is easy to understand: less water around the sink and no complicated installation story.",
                name: "Home goods buyer",
              },
              {
                quote:
                  "It reads like a practical add-on product customers could discover beside faucet parts.",
                name: "Hardware aisle manager",
              },
              {
                quote:
                  "The technical explanation is simple enough for homeowners while still giving retailers useful specs.",
                name: "Kitchen contractor",
              },
            ].map((item) => (
              <figure
                key={item.name}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
              >
                <blockquote className="text-base leading-7 text-slate-700">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-5 text-sm font-semibold text-slate-950">
                  {item.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Common questions before customers request details.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The FAQ keeps expectations clear: this is a faucet-tip accessory,
              not a powered device or full faucet replacement.
            </p>
          </div>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTASection
        title={`Introduce ${product.name} with a page customers can understand.`}
        description="Give shoppers the simple explanation first, then support the decision with installation notes, specifications, comparison details, and inquiry capture."
        primaryHref="/contact"
        primaryLabel="Request product information"
        secondaryHref="/specs"
        secondaryLabel="Review specs"
      />
    </>
  );
}

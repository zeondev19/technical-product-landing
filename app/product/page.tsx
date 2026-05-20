import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Home, Store, Wrench } from "lucide-react";
import BenefitCard from "@/components/BenefitCard";
import CTASection from "@/components/CTASection";
import ProductFeatureCard from "@/components/ProductFeatureCard";
import { benefits, features, product } from "@/lib/constants";

export default function ProductPage() {
  return (
    <>
      <section className="bg-white px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
              Product overview
            </p>
            <h1 className="mt-4 text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
              A faucet-end upgrade with a clear everyday purpose.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              {product.name} replaces the removable aerator at the end of a
              compatible kitchen faucet. It is positioned for retail customers
              who want less splash and more control without replacing the full
              faucet.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-cyan-600 px-6 text-sm font-semibold text-white transition hover:bg-cyan-700"
              >
                Request product information
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/specs"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-200 px-6 text-sm font-semibold text-slate-900 transition hover:border-cyan-300 hover:text-cyan-700"
              >
                View specs
              </Link>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 shadow-xl shadow-slate-950/5">
            <Image
              src="/images/aquaflow-snap-product.png"
              alt="AquaFlow Snap product render"
              width={1400}
              height={1000}
              className="aspect-[4/3] rounded-[1.1rem] object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="section-pad bg-slate-50">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Feature breakdown
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The product page separates hardware details from customer
              outcomes, making the technical part easier for shoppers and retail
              buyers to evaluate.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <ProductFeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              What the customer gets from a small part.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              A technical landing page should answer what the product does,
              what changes after installation, and why the customer should care
              before asking for personal information.
            </p>
          </div>
          <div className="grid gap-4">
            {benefits.map((benefit) => (
              <BenefitCard key={benefit.title} {...benefit} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-cyan-50/70">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              "Studio product render",
              "Thread fit guide",
              "Retail package concept",
            ].map((label, index) => (
              <figure
                key={label}
                className="overflow-hidden rounded-lg border border-cyan-100 bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] bg-slate-100">
                  {index === 0 ? (
                    <Image
                      src="/images/aquaflow-snap-product.png"
                      alt={label}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center p-8">
                      <div className="flex size-24 items-center justify-center rounded-full border border-dashed border-cyan-300 bg-cyan-50 text-cyan-700">
                        <Wrench className="size-10" aria-hidden="true" />
                      </div>
                    </div>
                  )}
                </div>
                <figcaption className="px-5 py-4 text-sm font-semibold text-slate-950">
                  {label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              What makes it different
            </h2>
            <div className="mt-6 grid gap-4">
              {[
                      "The page explains the actual unit location: it replaces the removable aerator at the faucet tip.",
                "The benefit language is concrete: splash control, smoother flow, easier rinsing, simple maintenance.",
                "Retail sections connect the product to shelf placement, buyer concerns, and channel inquiries.",
              ].map((item) => (
                <p
                  key={item}
                  className="flex gap-3 rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-700 ring-1 ring-slate-200"
                >
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  {item}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Ideal users
            </h2>
            <div className="mt-6 grid gap-4">
              {[
                {
                  title: "Homeowners and renters",
                  text: "People who want a cleaner sink experience without replacing a faucet.",
                  icon: Home,
                },
                {
                  title: "Retail hardware stores",
                  text: "Stores that need small kitchen upgrades with easy-to-explain benefits.",
                  icon: Store,
                },
                {
                  title: "Contractors and maintenance teams",
                  text: "Pros who replace faucet-end parts during small kitchen refreshes.",
                  icon: Wrench,
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <item.icon
                    className="size-7 text-cyan-700"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-base font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Need product details for a retail or customer conversation?"
        description="Request product information, compatibility notes, or retail materials from one clear lead capture path."
        primaryHref="/contact"
        primaryLabel="Request product information"
      />
    </>
  );
}

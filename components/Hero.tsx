import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Waves } from "lucide-react";
import { product } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_70%_0%,rgba(8,145,178,0.18),transparent_38%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-6 sm:py-16 lg:grid-cols-[0.96fr_1.04fr] lg:px-8 lg:py-20">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-5xl font-semibold leading-[1.02] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            {product.name}
          </h1>
          <p className="mt-6 max-w-xl text-xl font-medium leading-8 text-slate-800">
            {product.tagline}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Replace the removable aerator at the end of a compatible kitchen
            faucet with a compact flow-control unit that helps reduce splash,
            soften harsh streams, and keep daily rinsing under control.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-cyan-600 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600"
            >
              Request product info
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-900 transition hover:border-cyan-300 hover:text-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600"
            >
              See how it works
            </Link>
          </div>

          <dl className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              {
                label: "Less splash",
                value: "Steadier sink use",
                icon: Waves,
              },
              {
                label: "Easy install",
                value: "No faucet replacement",
                icon: CheckCircle2,
              },
              {
                label: "No power",
                value: "Mechanical upgrade",
                icon: ShieldCheck,
              },
            ].map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-lg border border-slate-200 bg-white/80 p-4 shadow-sm"
              >
                <dt className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                  <Icon className="size-4 text-cyan-700" aria-hidden="true" />
                  {label}
                </dt>
                <dd className="mt-2 text-sm leading-5 text-slate-600">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative z-10">
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 shadow-2xl shadow-cyan-950/10">
            <Image
              src="/images/aquaflow-snap-product.png"
              width={1400}
              height={1000}
              alt="AquaFlow Snap faucet aerator replacement product render"
              className="aspect-[1.28/1] w-full object-cover"
              priority
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/70 bg-white/88 p-4 shadow-lg backdrop-blur">
              <p className="text-sm font-semibold text-slate-950">
                Clear promise: less splash, easier rinsing
              </p>
              <p className="mt-1 text-sm leading-5 text-slate-600">
                A small faucet-tip unit shoppers can understand in one glance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Droplet } from "lucide-react";
import { navItems, product } from "@/lib/constants";
import NewsletterForm from "@/components/NewsletterForm";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg bg-cyan-500 text-white">
              <Droplet className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold">{product.brand}</p>
              <p className="text-xs text-slate-400">{product.name}</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-6 text-slate-300">
            Product education, compatibility guidance, and retail inquiry
            capture for a compact kitchen faucet accessory.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold">Pages</p>
          <div className="mt-4 grid gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-300 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Admin
            </Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold">Product updates</p>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Product availability, compatibility notes, and retailer update
            capture.
          </p>
          <div className="mt-4">
            <NewsletterForm variant="dark" />
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-slate-500">
        Fictional portfolio product. No checkout or off-platform contact details
        are included.
      </div>
    </footer>
  );
}

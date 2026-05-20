import { MailCheck, ShieldCheck, TimerReset } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <h1 className="text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
            Request product information.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Ask about compatibility, installation, retail availability, or
            distributor opportunities. The form adapts to homeowners, retailers,
            contractors, and channel partners.
          </p>
          <div className="mt-8 grid gap-4">
            {[
              {
                title: "Compatibility help",
                text: "Ask whether the faucet-tip replacement path makes sense for a kitchen, rental, store aisle, or install project.",
                icon: ShieldCheck,
              },
              {
                title: "Retail-ready details",
                text: "Request product information, packaging notes, fit guidance, or distributor materials from one form.",
                icon: MailCheck,
              },
              {
                title: "Fast routing",
                text: "Choose the inquiry and customer type so homeowner, contractor, retailer, and distributor questions are easier to sort.",
                icon: TimerReset,
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
              >
                <item.icon className="size-7 text-cyan-700" aria-hidden="true" />
                <h2 className="mt-4 text-base font-semibold text-slate-950">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}

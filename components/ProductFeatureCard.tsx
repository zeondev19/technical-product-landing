import type { LucideIcon } from "lucide-react";

type ProductFeatureCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export default function ProductFeatureCard({
  title,
  description,
  icon: Icon,
}: ProductFeatureCardProps) {
  return (
    <article className="group rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-xl hover:shadow-cyan-950/5">
      <div className="flex size-11 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700 transition group-hover:bg-cyan-600 group-hover:text-white">
        <Icon className="size-5" aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-slate-950">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}

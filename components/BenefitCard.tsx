import type { LucideIcon } from "lucide-react";

type BenefitCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export default function BenefitCard({
  title,
  description,
  icon: Icon,
}: BenefitCardProps) {
  return (
    <article className="rounded-lg bg-slate-50 p-6 ring-1 ring-slate-200 transition hover:bg-white hover:shadow-lg hover:shadow-slate-950/5">
      <div className="flex items-start gap-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-slate-950">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
        </div>
      </div>
    </article>
  );
}

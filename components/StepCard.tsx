type StepCardProps = {
  step: string;
  title: string;
  description: string;
};

export default function StepCard({ step, title, description }: StepCardProps) {
  return (
    <article className="relative rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg bg-cyan-600 px-2 text-sm font-semibold text-white">
        {step}
      </span>
      <h3 className="mt-5 text-lg font-semibold text-slate-950">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}

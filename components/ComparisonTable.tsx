const rows = [
  {
    label: "Splash control",
    standard: "Basic stream break-up; performance varies by faucet",
    aquaflow: "Flow face designed to organize the stream and reduce scattering",
  },
  {
    label: "Installation",
    standard: "Often already installed, but rarely explained to shoppers",
    aquaflow: "Clear replacement path with gasket set and adapter guide",
  },
  {
    label: "Retail story",
    standard: "Usually sold as a plumbing replacement part",
    aquaflow: "Presented as an everyday kitchen comfort upgrade",
  },
  {
    label: "Maintenance",
    standard: "Can clog without obvious cleaning guidance",
    aquaflow: "Removable screen messaging encourages simple rinse maintenance",
  },
];

export default function ComparisonTable() {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-[720px] divide-y divide-slate-200 text-left">
          <caption className="sr-only">
            Product comparison between standard aerators and AquaFlow Snap
          </caption>
          <thead className="bg-slate-950 text-white">
            <tr>
              <th scope="col" className="px-5 py-4 text-sm font-semibold">
                Decision point
              </th>
              <th scope="col" className="px-5 py-4 text-sm font-semibold">
                Standard aerator
              </th>
              <th scope="col" className="px-5 py-4 text-sm font-semibold">
                AquaFlow Snap
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  className="bg-slate-50 px-5 py-4 text-sm font-semibold text-slate-900"
                >
                  {row.label}
                </th>
                <td className="px-5 py-4 text-sm leading-6 text-slate-600">
                  {row.standard}
                </td>
                <td className="px-5 py-4 text-sm leading-6 text-cyan-900">
                  {row.aquaflow}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

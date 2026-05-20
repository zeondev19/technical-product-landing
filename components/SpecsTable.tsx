type SpecsTableProps = {
  rows: [string, string][];
};

export default function SpecsTable({ rows }: SpecsTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left">
          <caption className="sr-only">AquaFlow Snap technical specifications</caption>
          <tbody className="divide-y divide-slate-100">
            {rows.map(([label, value]) => (
              <tr key={label}>
                <th
                  scope="row"
                  className="w-1/3 bg-slate-50 px-5 py-4 text-sm font-semibold text-slate-800"
                >
                  {label}
                </th>
                <td className="px-5 py-4 text-sm leading-6 text-slate-600">
                  {value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

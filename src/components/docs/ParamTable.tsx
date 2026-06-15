import { ReactNode } from "react";

interface Param {
  name: string;
  type: string;
  required: boolean;
  description: ReactNode;
}

export function ParamTable({ params }: { params: Param[] }) {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[14px]">
          <thead className="bg-slate-50 border-b border-slate-200/60">
            <tr>
              <th className="px-5 py-3 font-semibold text-[#0a1b33]">Parameter</th>
              <th className="px-5 py-3 font-semibold text-[#0a1b33]">Type</th>
              <th className="px-5 py-3 font-semibold text-[#0a1b33]">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {params.map((col, i) => (
              <tr key={i}>
                <td className="px-5 py-4 align-top">
                  <div className="flex items-center gap-2">
                    <code className="font-mono font-medium text-[#0a1b33]">{col.name}</code>
                    {col.required && (
                      <span className="rounded-md bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-red-600 uppercase tracking-wider">
                        Required
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-5 py-4 align-top">
                  <span className="text-slate-500 font-mono text-[13px]">{col.type}</span>
                </td>
                <td className="px-5 py-4 align-top text-slate-600 leading-relaxed">
                  {col.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

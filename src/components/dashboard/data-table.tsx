import React from "react";
import { cn } from "../../lib/utils";

interface DataTableProps {
  headers: React.ReactNode[];
  children: React.ReactNode;
  className?: string;
}

export function DataTable({ headers, children, className }: DataTableProps) {
  return (
    <div className={cn("w-full overflow-x-auto", className)}>
      <table className="w-full text-left text-[14px]">
        <thead className="border-b border-[rgba(148,163,184,0.18)]">
          <tr>
            {headers.map((header, i) => (
              <th key={i} className="px-5 py-3 font-medium text-slate-500 text-[13px] whitespace-nowrap">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[rgba(148,163,184,0.12)]">
          {children}
        </tbody>
      </table>
    </div>
  );
}

export const DataTableRow: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void; key?: React.Key }> = ({ children, className, onClick }) => {
  return (
    <tr 
      onClick={onClick}
      className={cn(
        "group transition-colors",
        onClick && "cursor-pointer hover:bg-slate-50/80",
        className
      )}
    >
      {children}
    </tr>
  );
}

export function DataTableCell({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <td className={cn("px-5 py-4 whitespace-nowrap text-slate-700", className)}>
      {children}
    </td>
  );
}

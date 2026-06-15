import React from "react";
import { cn } from "../../lib/utils";

interface SectionCardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  key?: React.Key;
}

export function SectionCard({ children, className, noPadding = false }: SectionCardProps) {
  return (
    <div className={cn(
      "bg-[#ffffff] rounded-2xl border border-[rgba(148,163,184,0.22)] shadow-[0_1px_3px_0_rgba(0,0,0,0.02)]",
      !noPadding && "p-6",
      className
    )}>
      {children}
    </div>
  );
}

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function CardHeader({ title, subtitle, action }: CardHeaderProps) {
  return (
    <div className="flex justify-between items-start mb-6">
      <div>
        <h3 className="text-[14px] font-semibold text-[#0f172a] tracking-tight">{title}</h3>
        {subtitle && (
          <p className="text-[13px] text-slate-500 mt-1">{subtitle}</p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

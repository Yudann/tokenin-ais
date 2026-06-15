import React from "react";
import { SectionCard } from "./section-card";
import { cn } from "../../lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  helpText?: string;
  className?: string;
}

export function StatCard({ title, value, trend, trendUp, helpText, className }: StatCardProps) {
  return (
    <SectionCard className={cn("p-5", className)}>
      <div className="flex flex-col h-full justify-between">
        <h3 className="text-[13px] font-medium text-slate-500">{title}</h3>
        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-display font-semibold text-[#0f172a]">{value}</span>
            {trend && (
              <span className={cn(
                "text-[12px] font-medium",
                trendUp ? "text-[#16a34a]" : "text-slate-400"
              )}>
                {trend}
              </span>
            )}
          </div>
          {helpText && (
            <p className="text-[12px] text-slate-400 mt-1">{helpText}</p>
          )}
        </div>
      </div>
    </SectionCard>
  );
}

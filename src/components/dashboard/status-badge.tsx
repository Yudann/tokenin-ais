import React from "react";
import { cn } from "../../lib/utils";

interface StatusBadgeProps {
  variant: "success" | "warning" | "error" | "info" | "neutral";
  children: React.ReactNode;
  className?: string;
}

export function StatusBadge({ variant, children, className }: StatusBadgeProps) {
  const styles = {
    success: "bg-[#16a34a]/10 text-[#16a34a] border-[#16a34a]/20",
    warning: "bg-[#f59e0b]/10 text-[#d97706] border-[#f59e0b]/20",
    error: "bg-[#ef4444]/10 text-[#dc2626] border-[#ef4444]/20",
    info: "bg-[#2563eb]/10 text-[#2563eb] border-[#2563eb]/20",
    neutral: "bg-slate-100 text-slate-600 border-slate-200/60",
  };

  return (
    <span className={cn(
      "inline-flex items-center px-2 py-0.5 rounded-xl text-[11px] font-medium border",
      styles[variant],
      className
    )}>
      {children}
    </span>
  );
}

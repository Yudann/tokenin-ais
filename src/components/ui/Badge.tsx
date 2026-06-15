import { ReactNode } from "react";
import { cn } from "../../lib/utils";

interface BadgeProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "success" | "warning" | "brand";
}

export function Badge({ children, className, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-xl text-[11px] font-semibold border transition-colors",
        {
          "bg-slate-100 text-slate-600 border-slate-200/60": variant === "default",
          "bg-emerald-50 text-emerald-600 border-emerald-200/60": variant === "success",
          "bg-amber-50 text-amber-600 border-amber-200/60": variant === "warning",
          "bg-[#0a152d] text-white border-transparent": variant === "brand",
        },
        className
      )}
    >
      {children}
    </span>
  );
}

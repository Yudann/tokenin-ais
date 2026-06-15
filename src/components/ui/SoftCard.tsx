import React, { ReactNode } from "react";
import { cn } from "../../lib/utils";

interface SoftCardProps {
  children: ReactNode;
  className?: string;
  as?: React.ElementType;
}

export function SoftCard({ children, className, as: Component = "div", ...props }: SoftCardProps & React.HTMLAttributes<HTMLElement>) {
  return (
    <Component
      className={cn(
        "rounded-[28px] bg-white border border-slate-200/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.08)]",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

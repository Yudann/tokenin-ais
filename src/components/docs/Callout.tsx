import { Info, AlertTriangle, CircleCheck, CircleAlert } from "lucide-react";
import { cn } from "../../lib/utils";
import { ReactNode } from "react";

interface CalloutProps {
  type: "info" | "warning" | "success" | "danger";
  title?: string;
  children: ReactNode;
}

const config = {
  info: {
    icon: Info,
    styles: "border-blue-200 bg-blue-50/50 text-blue-900",
    iconWrapper: "bg-blue-100/50 text-blue-600",
  },
  warning: {
    icon: AlertTriangle,
    styles: "border-amber-200 bg-amber-50/50 text-amber-900",
    iconWrapper: "bg-amber-100/50 text-amber-600",
  },
  success: {
    icon: CircleCheck,
    styles: "border-emerald-200 bg-emerald-50/50 text-emerald-900",
    iconWrapper: "bg-emerald-100/50 text-emerald-600",
  },
  danger: {
    icon: CircleAlert,
    styles: "border-red-200 bg-red-50/50 text-red-900",
    iconWrapper: "bg-red-100/50 text-red-600",
  },
};

export function Callout({ type, title, children }: CalloutProps) {
  const { icon: Icon, styles, iconWrapper } = config[type];

  return (
    <div className={cn("my-6 flex gap-4 rounded-2xl border p-5", styles)}>
      <div className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl", iconWrapper)}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="space-y-1 text-[14px] leading-relaxed">
        {title && <h5 className="font-semibold">{title}</h5>}
        <div className="opacity-90">{children}</div>
      </div>
    </div>
  );
}

export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[13px] font-mono text-slate-800">
      {children}
    </code>
  );
}

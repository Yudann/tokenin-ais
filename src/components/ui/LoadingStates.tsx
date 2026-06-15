import React from "react";
import { cn } from "../../lib/utils";

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-slate-200/60", className)}
      {...props}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-4 shadow-sm w-full">
      <div className="flex justify-between items-center">
        <Skeleton className="h-6 w-3/12 rounded-lg" />
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-10/12 rounded-lg" />
        <Skeleton className="h-4 w-7/12 rounded-lg" />
      </div>
      <div className="pt-2 flex justify-end gap-2">
        <Skeleton className="h-8 w-20 rounded-xl" />
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div className="border border-slate-100 bg-white rounded-2xl overflow-hidden shadow-sm w-full">
      <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-100 flex gap-4">
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={i} className="h-5 flex-1 rounded" />
        ))}
      </div>
      <div className="divide-y divide-slate-100">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="px-6 py-4 flex gap-4 items-center">
            {Array.from({ length: cols }).map((_, c) => (
              <Skeleton
                key={c}
                className={cn(
                  "h-4 flex-1 rounded",
                  c === 0 ? "w-2/12" : c === cols - 1 ? "w-1/12" : "w-3/12"
                )}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

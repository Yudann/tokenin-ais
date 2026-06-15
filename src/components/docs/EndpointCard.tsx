import { cn } from "../../lib/utils";

interface EndpointCardProps {
  method: "GET" | "POST" | "DELETE" | "PATCH" | "PUT";
  path: string;
  description: string;
  authRequired?: boolean;
}

export function EndpointCard({ method, path, description, authRequired = true }: EndpointCardProps) {
  const methodColors = {
    GET: "bg-blue-100 text-blue-700 border-blue-200",
    POST: "bg-emerald-100 text-emerald-700 border-emerald-200",
    DELETE: "bg-red-100 text-red-700 border-red-200",
    PATCH: "bg-amber-100 text-amber-700 border-amber-200",
    PUT: "bg-purple-100 text-purple-700 border-purple-200",
  };

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md my-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={cn("px-2 py-1 rounded-lg text-[11px] font-bold tracking-wider", methodColors[method])}>
            {method}
          </span>
          <code className="font-mono text-[14px] font-semibold text-[#0a1b33]">{path}</code>
        </div>
        {authRequired && (
           <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">Auth Required</span>
        )}
      </div>
      <p className="text-[14px] text-slate-500 leading-relaxed">{description}</p>
    </div>
  );
}

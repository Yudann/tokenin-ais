import React, { useState } from "react";
import { Download, Search, Filter, RefreshCw, ChevronRight } from "lucide-react";
import { PageTransition } from "../../components/dashboard/page-transition";
import { ContentWrapper } from "../../components/dashboard/content-wrapper";
import { DashboardHeader } from "../../components/dashboard/dashboard-header";
import { SectionCard } from "../../components/dashboard/section-card";
import { useToast } from "../../components/ui/Toast";
import { DetailDrawer } from "../../components/ui/Drawer";
import { cn } from "../../lib/utils";

const mockLogs = [
  { id: 1, status: "Success", statusCode: 200, time: "Just now", endpoint: "POST /v1/chat/completions", alias: "free/fast", provider: "Groq", source: "API Key webuildy", latency: "420ms", result: "200 OK", rawDetail: { provider: "Groq", model: "llama-3.3-70b-versatile" } },
  { id: 2, status: "Success", statusCode: 200, time: "2m ago", endpoint: "POST /v1/chat/completions", alias: "free/code", provider: "OpenRouter", source: "API Key meuz", latency: "630ms", result: "200 OK", rawDetail: { provider: "OpenRouter", model: "qwen/qwen3-coder" } },
  { id: 3, status: "Warning", statusCode: 200, time: "5m ago", endpoint: "POST /v1/chat/completions", alias: "free/fast", provider: "Groq → OpenRouter", source: "App production", latency: "810ms", result: "Fallback active", rawDetail: { provider: "OpenRouter", original: "Groq", model: "llama-3.3-70b-versatile" } },
  { id: 4, status: "Error", statusCode: 429, time: "12m ago", endpoint: "POST /v1/chat/completions", alias: "free/fast", provider: "Groq", source: "App production", latency: "112ms", result: "Rate limit exceeded", rawDetail: { provider: "Groq", code: "rate_limit_exceeded", retryAfter: "42s" },
    errorExplanation: "Provider Groq sedang terkena rate limit. Request gagal karena batas request atau token pada akun provider sudah tercapai.",
    suggestions: ["Tunggu beberapa saat (sekitar 42s)", "Aktifkan fitur Fallback", "Gunakan provider alternatif", "Cek limit akun Groq kamu"]
  },
  { id: 5, status: "Error", statusCode: 401, time: "1hr ago", endpoint: "POST /v1/chat/completions", alias: "free/smart", provider: "Gemini", source: "Playground", latency: "89ms", result: "Invalid provider key", rawDetail: { provider: "Gemini", code: "unauthenticated" },
    errorExplanation: "API Key provider Gemini tidak valid atau sudah ditarik/reovked.",
    suggestions: ["Perbarui API Key Gemini di halaman Providers", "Cek koneksi API Key"]
  },
];

export function LogsPage() {
  const toast = useToast();
  const [selectedLog, setSelectedLog] = useState<typeof mockLogs[0] | null>(null);

  const handleExport = () => {
    toast.success("Logs exported successfully!", "Payload log JSON diunduh ke device Anda.");
  };

  return (
    <PageTransition className="w-full">
      <ContentWrapper>
        <DashboardHeader 
          title="Logs" 
          subtitle="Debug request, provider, alias, fallback, dan error dari satu tempat."
          actions={
            <div className="flex items-center gap-2">
              <button 
                onClick={handleExport}
                className="bg-white border border-slate-200 text-slate-705 px-3 py-1.5 rounded-lg text-[13px] font-semibold hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" /> Export
              </button>
              <button className="bg-white border border-slate-200 text-slate-705 px-3 py-1.5 rounded-lg text-[13px] font-semibold hover:bg-slate-50 transition-colors shadow-sm cursor-pointer">
                Docs
              </button>
            </div>
          }
        />

        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
             <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
             <input 
               type="text" 
               placeholder="Search logs by request ID, endpoint, or alias..." 
               className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-[13px] placeholder:text-slate-400 focus:outline-none focus:border-[#0a152d]"
             />
          </div>
          <div className="flex flex-wrap sm:flex-nowrap gap-2">
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer min-h-[40px]">
              <Filter className="w-3.5 h-3.5 shrink-0" /> <span className="whitespace-nowrap">Status: All</span>
            </button>
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer min-h-[40px]">
              <span className="whitespace-nowrap">Provider: All</span>
            </button>
            <button className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer shrink-0">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <SectionCard noPadding className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[rgba(148,163,184,0.12)] bg-[#f8fafc]">
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500 w-24">Status</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500 w-28">Time</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Endpoint</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Alias</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Provider</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Source</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500 w-24 text-right">Latency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(148,163,184,0.12)]">
                {mockLogs.map((log) => (
                  <tr 
                    key={log.id} 
                    className="hover:bg-slate-50/50 transition-colors cursor-pointer group"
                    onClick={() => setSelectedLog(log)}
                  >
                    <td className="px-5 py-3">
                      <div className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg text-[11px] font-semibold border", 
                        log.status === "Success" ? "bg-green-50 text-green-700 border-green-200/60" :
                        log.status === "Warning" ? "bg-amber-50 text-amber-700 border-amber-200/60" :
                        "bg-red-50 text-red-700 border-red-200/60"
                      )}>
                        {log.statusCode}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-[12px] text-slate-500 font-medium">{log.time}</td>
                    <td className="px-5 py-3 text-[12px] font-mono text-slate-700 font-semibold">{log.endpoint}</td>
                    <td className="px-5 py-3"><code className="text-[11px] font-mono bg-slate-100 text-slate-605 px-1.5 py-0.5 rounded font-semibold">{log.alias}</code></td>
                    <td className="px-5 py-3 text-[12px] text-slate-600 font-semibold">{log.provider}</td>
                    <td className="px-5 py-3 text-[12px] text-slate-500 font-semibold">{log.source}</td>
                    <td className="px-5 py-3 text-[12px] text-slate-400 font-mono text-right font-semibold">{log.latency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </ContentWrapper>

      {/* ================= INLINE DRAWER: SPECIFIC LOG DATA ================= */}
      <DetailDrawer
        open={selectedLog !== null}
        onOpenChange={(open) => !open && setSelectedLog(null)}
        title="Gateway Activity Log Details"
        size="md"
      >
        {selectedLog && (
          <div className="space-y-6">
            <div className="space-y-4">
               <div className="flex items-center gap-3">
                 <div className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[12px] font-bold border", 
                        selectedLog.status === "Success" ? "bg-green-50 text-green-700 border-green-200/60" :
                        selectedLog.status === "Warning" ? "bg-amber-50 text-amber-700 border-amber-200/60" :
                        "bg-red-50 text-red-700 border-red-200/60"
                      )}>
                        {selectedLog.statusCode} {selectedLog.status}
                  </div>
                  <span className="text-[13px] font-bold text-slate-800">{selectedLog.result}</span>
               </div>
               
               {selectedLog.errorExplanation && (
                 <div className="bg-red-50 border border-red-100 p-4 rounded-2xl space-y-3.5">
                   <p className="text-[13px] text-red-800 font-semibold leading-relaxed">{selectedLog.errorExplanation}</p>
                   
                   {selectedLog.suggestions && (
                     <div className="space-y-1.5">
                       <span className="text-[10px] font-extrabold text-red-700/60 uppercase tracking-wider block">Recommended Fix Actions:</span>
                       <ul className="text-xs text-red-700 list-disc ml-4 space-y-1">
                         {selectedLog.suggestions.map((s, i) => <li key={i} className="font-semibold">{s}</li>)}
                       </ul>
                     </div>
                   )}
                 </div>
               )}
            </div>

            <div className="space-y-3">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Routing Specs</h4>
              <div className="bg-slate-50/55 border border-slate-105 rounded-2xl p-4 space-y-2.5">
                 <div className="flex justify-between text-[13px]">
                   <span className="text-slate-500 font-medium font-semibold">Endpoint</span>
                   <span className="font-mono text-slate-800 font-bold text-xs">{selectedLog.endpoint}</span>
                 </div>
                 <div className="flex justify-between text-[13px]">
                   <span className="text-slate-500 font-medium font-semibold">Alias</span>
                   <code className="text-slate-800 font-mono bg-white border border-slate-200/60 px-2 py-0.5 rounded text-xs font-semibold">{selectedLog.alias}</code>
                 </div>
                 <div className="flex justify-between text-[13px]">
                   <span className="text-slate-500 font-medium font-semibold">Provider Route</span>
                   <span className="text-slate-800 font-bold">{selectedLog.provider}</span>
                 </div>
                 <div className="flex justify-between text-[13px]">
                   <span className="text-slate-500 font-medium font-semibold">Gateway Latency</span>
                   <span className="text-slate-800 font-mono font-bold text-xs">{selectedLog.latency}</span>
                 </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Raw Response Payload</h4>
              <div className="bg-[#0f172a] rounded-2xl p-4.5 font-mono text-[11.5px] text-emerald-400 overflow-x-auto shadow-inner select-all leading-normal max-h-80">
                <pre>{JSON.stringify(selectedLog.rawDetail, null, 2)}</pre>
              </div>
            </div>
          </div>
        )}
      </DetailDrawer>
    </PageTransition>
  );
}

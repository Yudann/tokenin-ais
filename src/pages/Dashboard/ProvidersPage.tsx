import React, { useState } from "react";
import { Plus, Server, Settings, CheckCircle2, AlertCircle, X, Shield, Globe, Trash2, KeyRound, Radio } from "lucide-react";
import { PageTransition } from "../../components/dashboard/page-transition";
import { ContentWrapper } from "../../components/dashboard/content-wrapper";
import { DashboardHeader } from "../../components/dashboard/dashboard-header";
import { DetailDrawer } from "../../components/ui/Drawer";
import { ConfirmDialog } from "../../components/ui/Modal";
import { CopyButton } from "../../components/ui/CopyButton";
import { useToast } from "../../components/ui/Toast";

const initialProviders = [
  { id: 1, name: "Groq", status: "Connected", endpoint: "api.groq.com", lastChecked: "Just now", aliases: 2, apiKeyMasked: "gsk_y3df••••••••••••" },
  { id: 2, name: "OpenRouter", status: "Connected", endpoint: "openrouter.ai", lastChecked: "10m ago", aliases: 1, apiKeyMasked: "sk-or-v1-••••••••••••" },
  { id: 3, name: "Gemini", status: "Not Connected", endpoint: "generativelanguage.googleapis.com", lastChecked: "-", aliases: 0, apiKeyMasked: "" },
  { id: 4, name: "Ollama", status: "Local Ready", endpoint: "localhost:11434", lastChecked: "1hr ago", aliases: 1, apiKeyMasked: "Local (No Key Required)" },
  { id: 5, name: "Qwen", status: "Rate Limited", endpoint: "dashscope.aliyuncs.com", lastChecked: "5m ago", aliases: 1, apiKeyMasked: "qwen_sk_••••••••••••" },
  { id: 6, name: "Kimi", status: "Not Connected", endpoint: "api.moonshot.cn", lastChecked: "-", aliases: 0, apiKeyMasked: "" },
  { id: 7, name: "DeepSeek", status: "Not Connected", endpoint: "api.deepseek.com", lastChecked: "-", aliases: 0, apiKeyMasked: "" },
  { id: 8, name: "Cloudflare Workers AI", status: "Not Connected", endpoint: "api.cloudflare.com", lastChecked: "-", aliases: 0, apiKeyMasked: "" },
];

export function ProvidersPage() {
  const toast = useToast();
  const [providers, setProviders] = useState(initialProviders);
  const [selectedProvider, setSelectedProvider] = useState<typeof initialProviders[0] | null>(null);
  const [removeConfirmId, setRemoveConfirmId] = useState<number | null>(null);

  const handleTriggerConnectProvider = () => {
    window.dispatchEvent(new CustomEvent("open-modal", { detail: { type: "connect-provider" } }));
  };

  const handleOpenDetail = (provider: typeof initialProviders[0]) => {
    setSelectedProvider(provider);
  };

  const executeRemoveConnection = () => {
    if (removeConfirmId === null) return;
    const target = providers.find(p => p.id === removeConfirmId);
    if (!target) return;

    setProviders(prev => prev.map(p => {
      if (p.id === removeConfirmId) {
        return {
          ...p,
          status: "Not Connected",
          lastChecked: "-",
          aliases: 0,
          apiKeyMasked: ""
        };
      }
      return p;
    }));

    toast.success("Koneksi Dicabut", `API Key untuk provider ${target.name} telah dibersihkan.`);
    setRemoveConfirmId(null);
    setSelectedProvider(null);
  };

  const handleTestConnection = (name: string) => {
    toast.info("Testing integration connection...", `Mengirim payload handshake ke target gateway: ${name}`);
    setTimeout(() => {
      toast.success("Koneksi responsif!", `Ping sukses. Gateway mengembalikan status 200 OK.`);
    }, 1200);
  };

  return (
    <PageTransition className="w-full">
      <ContentWrapper>
        <DashboardHeader 
          title="Providers" 
          subtitle="Connect API key provider milikmu sendiri untuk mendelegasikan request model."
          actions={
            <div className="flex items-center gap-3">
               <button className="text-[13px] font-semibold text-slate-500 hover:text-slate-800 transition-colors">Docs</button>
               <button 
                 onClick={handleTriggerConnectProvider}
                 className="bg-[#0a152d] text-white px-4 py-2 rounded-[10px] text-[13px] font-semibold hover:bg-[#13203d] transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
               >
                  <Plus className="w-4 h-4" strokeWidth={2.5} /> Connect Provider
               </button>
            </div>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {providers.map((p) => (
             <div 
               key={p.name} 
               onClick={() => handleOpenDetail(p)}
               className="bg-white rounded-2xl border border-[rgba(148,163,184,0.22)] shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] p-5 flex flex-col hover:border-slate-400 transition-all cursor-pointer group hover:-translate-y-[1px]"
             >
               <div className="flex justify-between items-start mb-4">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-center shrink-0">
                     <Server className="w-5 h-5 text-slate-600" />
                   </div>
                   <div>
                     <h3 className="text-[14px] font-bold text-[#0f172a]">{p.name}</h3>
                     <p className="text-[11px] font-mono text-slate-400 font-semibold">{p.endpoint}</p>
                   </div>
                 </div>
               </div>
               
               <div className="flex items-center gap-2 mb-6">
                 {p.status === "Connected" && (
                   <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10.5px] font-bold bg-green-50 text-green-700 border border-green-200/60">
                     <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> {p.status}
                   </span>
                 )}
                 {p.status === "Not Connected" && (
                   <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10.5px] font-bold bg-slate-50 text-slate-500 border border-slate-200">
                     {p.status}
                   </span>
                 )}
                 {p.status === "Local Ready" && (
                   <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10.5px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                     <Radio className="w-3.5 h-3.5 animate-pulse shrink-0" /> {p.status}
                   </span>
                 )}
                 {p.status === "Rate Limited" && (
                   <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10.5px] font-bold bg-amber-50 text-amber-700 border border-amber-200/60">
                     <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {p.status}
                   </span>
                 )}
               </div>

               <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
                 <div className="flex items-center gap-3 text-[11px] text-slate-400 font-semibold uppercase">
                    <span>{p.aliases} aliases</span>
                    <span>•</span>
                    <span>{p.lastChecked}</span>
                 </div>
                 <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 text-slate-400 hover:text-[#0a152d] hover:bg-slate-100 rounded-lg">
                    <Settings className="w-4 h-4" />
                 </button>
               </div>
             </div>
          ))}
        </div>

        {/* ================= INLINE DRAWER: PROVIDER DETAIL ================= */}
        <DetailDrawer
          open={selectedProvider !== null}
          onOpenChange={(open) => !open && setSelectedProvider(null)}
          title={selectedProvider ? `${selectedProvider.name} Credentials Details` : ""}
          size="md"
        >
          {selectedProvider && (
            <div className="space-y-6">
              {/* Status Section */}
              <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200/60 rounded-2xl">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-extrabold block">Connection Status</span>
                  <div className="flex items-center gap-2">
                     <div className={`w-2 h-2 rounded-full ${selectedProvider.status === "Connected" || selectedProvider.status === "Local Ready" ? "bg-green-500" : "bg-amber-500"}`} />
                     <span className="text-[13px] font-bold text-slate-800">{selectedProvider.status}</span>
                  </div>
                </div>
                <span className="text-[11px] text-slate-400 font-semibold">Checks: {selectedProvider.lastChecked}</span>
              </div>

              {/* Endpoint configuration */}
              <div className="space-y-3">
                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Credential Specs</h4>
                <div className="border border-slate-105 rounded-2xl p-4 space-y-3.5 bg-[#fbfcfd]">
                   <div className="flex justify-between items-center text-[13px]">
                     <span className="text-slate-500 flex items-center gap-1.5 font-medium"><Globe className="w-4 h-4 text-slate-400" /> API Gateway Endpoint</span>
                     <span className="font-mono text-slate-800 font-bold text-xs">{selectedProvider.endpoint}</span>
                   </div>
                   
                   <div className="flex justify-between items-center text-[13px]">
                     <span className="text-slate-500 flex items-center gap-1.5 font-medium"><KeyRound className="w-4 h-4 text-slate-400" /> Connected Key Mask</span>
                     <span className="font-mono text-slate-700 text-xs font-semibold">{selectedProvider.apiKeyMasked || "No active secret key"}</span>
                   </div>

                   <div className="flex justify-between items-center text-[13px] pt-3.5 border-t border-slate-100">
                     <span className="text-slate-500 font-medium">Model Aliases Routed</span>
                     <span className="font-extrabold text-slate-800">{selectedProvider.aliases} models active</span>
                   </div>
                </div>
              </div>

              {selectedProvider.aliases > 0 && (
                 <div className="space-y-2.5">
                   <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Active Configuration Aliases</h4>
                   <div className="flex flex-wrap gap-1.5">
                     {selectedProvider.name === "Groq" && (
                       <>
                         <code className="bg-slate-100 font-mono text-[11px] text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200/50 font-semibold">free/fast</code>
                         <code className="bg-slate-100 font-mono text-[11px] text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200/50 font-semibold">free/smart</code>
                       </>
                     )}
                     {selectedProvider.name === "OpenRouter" && (
                       <code className="bg-slate-100 font-mono text-[11px] text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200/50 font-semibold">free/code</code>
                     )}
                     {selectedProvider.name === "Ollama" && (
                       <code className="bg-slate-100 font-mono text-[11px] text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200/50 font-semibold">local/fast</code>
                     )}
                   </div>
                 </div>
              )}

              {/* Disclaimer */}
              <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl text-blue-900 text-[12px] leading-relaxed">
                 <strong className="font-semibold block mb-0.5">Projected Billing Information</strong>
                 Estimasi billing dihitung terpisah berdasarkan token prompt log. Tagihan actual, limit limit, dan bonus free tier tetap tunduk sepenuhnya di console provider yang bersangkutan.
              </div>

              {/* Drawer actions footer */}
              <div className="pt-6 border-t border-slate-100 flex gap-3">
                 <button 
                   onClick={() => handleTestConnection(selectedProvider.name)}
                   className="flex-1 bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-[13px] font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                 >
                   Test Connection
                 </button>
                 {selectedProvider.status !== "Not Connected" && (
                   <button 
                     onClick={() => setRemoveConfirmId(selectedProvider.id)}
                     className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-100 px-4 py-2.5 rounded-xl text-[13px] font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                   >
                     <Trash2 className="w-4.5 h-4.5" /> Disconnect
                   </button>
                 )}
              </div>
            </div>
          )}
        </DetailDrawer>

        {/* ================= CONFIRM DIALOG: DISCONNECT PROVIDER ================= */}
        <ConfirmDialog
          open={removeConfirmId !== null}
          onOpenChange={(open) => !open && setRemoveConfirmId(null)}
          title="Disconnect Provider Connection"
          description="Apakah Anda yakin ingin memutuskan integrasi ini? Token key tersimpan akan dibersihkan dari server, dan alias model yang bersandar ke provider ini akan dialihkan ke fallback route yang sesuai."
          actionLabel="Yes, disconnect"
          variant="danger"
          onAction={executeRemoveConnection}
        />

      </ContentWrapper>
    </PageTransition>
  );
}

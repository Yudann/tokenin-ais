import React from "react";
import { Copy, Plus, Server, CheckCircle2, ChevronRight, BarChart3, Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import { PageTransition } from "../../components/dashboard/page-transition";
import { ContentWrapper } from "../../components/dashboard/content-wrapper";
import { DashboardHeader } from "../../components/dashboard/dashboard-header";
import { SectionCard, CardHeader } from "../../components/dashboard/section-card";
import { stats, providers, recentLogs } from "../../lib/dashboard-mock-data";
import { CopyButton } from "../../components/ui/CopyButton";
import { useToast } from "../../components/ui/Toast";

export function OverviewPage() {
  const toast = useToast();

  const handleCreateProjectTrigger = () => {
    window.dispatchEvent(new CustomEvent("open-modal", { detail: { type: "create-project" } }));
  };

  const handleRotateKeyConfirm = () => {
    toast.info("Gating Rotation request...", "Silakan ganti/rotasi key melalui halaman API Keys.");
  };

  return (
    <PageTransition className="w-full">
      <ContentWrapper>
        <DashboardHeader 
          title="Overview" 
          subtitle="Ringkasan project aktif, gateway key, provider, dan aktivitas request terakhir."
          actions={
            <div className="flex items-center gap-3">
              <button className="text-[13px] font-semibold text-slate-500 hover:text-slate-800 transition-colors">Buka Docs</button>
              <button 
                onClick={handleCreateProjectTrigger}
                className="bg-[#0a152d] text-white px-4 py-2 rounded-[10px] text-[13px] font-semibold hover:bg-[#13203d] transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" strokeWidth={2.5} /> Create Project
              </button>
            </div>
          }
        />

        {/* Row 1: System Status Strip */}
        <div className="flex flex-wrap items-center gap-[2px] gap-y-1 mb-8 bg-slate-200/50 p-[3px] rounded-[14px] w-fit border border-slate-200/50">
          <div className="flex items-center gap-2 text-[12px] bg-white px-3 py-1.5 rounded-[11px] shadow-[0_1px_2px_0_rgba(0,0,0,0.02)]">
            <span className="text-slate-500 font-medium">Project:</span>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#16a34a]"></div>
              <span className="font-semibold text-slate-700">Active</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[12px] bg-white px-3 py-1.5 rounded-[11px] shadow-[0_1px_2px_0_rgba(0,0,0,0.02)]">
            <span className="text-slate-500 font-medium">Gateway Key:</span>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#16a34a]"></div>
              <span className="font-semibold text-slate-700">Active</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[12px] bg-white px-3 py-1.5 rounded-[11px] shadow-[0_1px_2px_0_rgba(0,0,0,0.02)]">
            <span className="text-slate-500 font-medium">Providers:</span>
            <span className="font-semibold text-slate-700">2 connected</span>
          </div>
          <div className="flex items-center gap-2 text-[12px] bg-white px-3 py-1.5 rounded-[11px] shadow-[0_1px_2px_0_rgba(0,0,0,0.02)]">
            <span className="text-slate-500 font-medium">Alias:</span>
            <span className="font-semibold text-slate-700">4 active</span>
          </div>
          <div className="flex items-center gap-2 text-[12px] bg-white px-3 py-1.5 rounded-[11px] shadow-[0_1px_2px_0_rgba(0,0,0,0.02)]">
            <span className="text-slate-500 font-medium">Fallback:</span>
            <span className="font-semibold text-slate-700">Basic</span>
          </div>
        </div>

        {/* Row 2: Primary Panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          
          <SectionCard className="flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-4 h-4 text-[#16a34a]" />
              <h3 className="text-[14px] font-semibold text-[#0f172a]">Gateway API Key</h3>
            </div>
            <div className="flex items-center justify-between bg-slate-50 border border-slate-200/60 rounded-xl p-2 mt-2">
              <code className="text-[13px] font-mono text-slate-700 px-2 font-semibold">tin_live_8f3d1e9a2cd47</code>
              <CopyButton value="tin_live_8f3d1e9a2cd47" label="Gateway Key" className="h-9 w-9" />
            </div>
            <p className="text-[12px] text-slate-500 mt-4 bg-slate-50 p-2.5 rounded-xl border border-slate-100/50">
              Simpan key ini di <code className="font-mono bg-white px-1 border border-slate-200 rounded">server-side</code> environment variable.
            </p>
            <div className="mt-auto pt-4 flex gap-3">
              <button 
                onClick={handleRotateKeyConfirm}
                className="text-[12px] font-semibold text-slate-600 hover:text-[#0a152d] hover:bg-slate-50 px-2.5 py-1.5 rounded-lg transition-colors border border-transparent hover:border-slate-200 cursor-pointer"
              >
                Rotate Key
              </button>
            </div>
          </SectionCard>

          <SectionCard className="flex flex-col">
            <CardHeader 
              title="Usage Summary" 
              action={
                <Link to="/dashboard/usage" className="p-1 px-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-700 transition-colors">
                  <BarChart3 className="w-4 h-4" />
                </Link>
              } 
            />
            <div className="grid grid-cols-2 gap-4 mt-auto">
               <div>
                  <div className="text-[12px] text-slate-500 mb-1">Requests</div>
                  <div className="text-2xl font-display font-semibold text-[#0a152d]">1,248</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Bulan ini</div>
               </div>
               <div>
                  <div className="text-[12px] text-slate-500 mb-1">Success Rate</div>
                  <div className="text-2xl font-display font-semibold text-[#0a152d]">97.2%</div>
                  <div className="text-[11px] text-[#16a34a] font-medium mt-0.5">Normal</div>
               </div>
               <div className="col-span-2 pt-3 border-t border-slate-100">
                 <div className="flex justify-between items-center text-[12px]">
                   <span className="text-slate-500">Average Latency</span>
                   <span className="font-mono text-slate-700 font-medium">512ms</span>
                 </div>
               </div>
            </div>
          </SectionCard>

          <SectionCard className="flex flex-col">
            <CardHeader title="Provider Health" />
            <div className="flex flex-col gap-3 mt-auto">
              <div className="flex items-center justify-between text-[13px]">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-slate-50 border border-slate-100 flex items-center justify-center"><Server className="w-3 h-3 text-slate-400" /></div>
                  <span className="font-medium text-slate-700">Groq</span>
                </div>
                <span className="text-[#16a34a] font-medium text-[12px]">Connected</span>
              </div>
              <div className="flex items-center justify-between text-[13px]">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-slate-50 border border-slate-100 flex items-center justify-center"><Server className="w-3 h-3 text-slate-400" /></div>
                  <span className="font-medium text-slate-700">OpenRouter</span>
                </div>
                <span className="text-[#16a34a] font-medium text-[12px]">Connected</span>
              </div>
              <div className="flex items-center justify-between text-[13px]">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-slate-50 border border-slate-100 flex items-center justify-center opacity-50"><Server className="w-3 h-3 text-slate-400" /></div>
                  <span className="font-medium text-slate-400">Gemini</span>
                </div>
                <span className="text-slate-400 text-[12px]">Not connected</span>
              </div>
              <div className="flex items-center justify-between text-[13px]">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-slate-50 border border-slate-100 flex items-center justify-center"><Server className="w-3 h-3 text-slate-400" /></div>
                  <span className="font-medium text-slate-700">Ollama</span>
                </div>
                <span className="text-slate-500 text-[12px]">Local Ready</span>
              </div>
            </div>
          </SectionCard>

        </div>

        {/* Row 3: Recent Logs + Next Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <SectionCard noPadding className="lg:col-span-2">
            <div className="p-5 border-b border-[rgba(148,163,184,0.12)] flex items-center justify-between bg-[#f8fafc] rounded-t-2xl">
              <h3 className="text-[14px] font-semibold text-[#0f172a]">Recent Logs</h3>
              <Link to="/dashboard/logs" className="text-[13px] font-medium text-slate-500 hover:text-[#0f172a] flex items-center gap-1 transition-colors">
                View all <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="divide-y divide-[rgba(148,163,184,0.12)]">
              {recentLogs.slice(0, 5).map(log => (
                <div key={log.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-50/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full shrink-0 ${
                      log.status === 'Success' ? 'bg-[#16a34a]' : 
                      log.status === 'Warning' ? 'bg-[#f59e0b]' : 'bg-[#ef4444]'
                    }`} />
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] font-medium text-slate-700">{log.endpoint}</span>
                        {log.alias !== "-" && (
                           <code className="text-[11px] font-mono bg-slate-100 text-slate-600 px-1 rounded">{log.alias}</code>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                        <span className={log.status === "Error" ? "text-red-500 font-medium" : ""}>{log.result}</span>
                        {log.provider !== "-" && (
                          <>
                            <span className="text-slate-300">•</span>
                            <span>{log.provider}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-[11px] text-slate-400 whitespace-nowrap text-right">
                    {log.time}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard className="flex flex-col bg-[#0a152d] text-white border-transparent">
             <div className="flex items-center gap-2 mb-6">
               <Terminal className="w-5 h-5 text-indigo-300" />
               <h3 className="text-[15px] font-semibold tracking-tight">Next Actions</h3>
             </div>
             <div className="space-y-3 flex-1">
                <Link to="/dashboard/playground" className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group">
                  <span className="text-[13px] font-medium text-slate-200 group-hover:text-white">Test di Playground</span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </Link>
                <Link to="/dashboard" className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group">
                  <span className="text-[13px] font-medium text-slate-200 group-hover:text-white">Create Model Alias</span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </Link>
                <Link to="/dashboard/providers" className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group">
                  <span className="text-[13px] font-medium text-slate-200 group-hover:text-white">Connect Provider</span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </Link>
             </div>
             <div className="mt-6 pt-4 border-t border-white/10">
               <a href="#" className="text-[12px] text-indigo-300 hover:text-indigo-200 font-medium transition-colors">Baca panduan Quickstart &rarr;</a>
             </div>
          </SectionCard>
        </div>

      </ContentWrapper>
    </PageTransition>
  );
}

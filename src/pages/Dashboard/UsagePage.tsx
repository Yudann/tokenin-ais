import React, { useState } from "react";
import { Download, ChevronDown } from "lucide-react";
import { PageTransition } from "../../components/dashboard/page-transition";
import { ContentWrapper } from "../../components/dashboard/content-wrapper";
import { DashboardHeader } from "../../components/dashboard/dashboard-header";
import { SectionCard } from "../../components/dashboard/section-card";
import { aliasUsage, dailyUsage, requestSources } from "../../lib/usage-mock-data";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "../../lib/utils";

export function UsagePage() {
  const [activeTab, setActiveTab] = useState<"Cost" | "Activity">("Cost");

  return (
    <PageTransition className="w-full">
      <ContentWrapper>
        <DashboardHeader 
          title="Usage" 
          subtitle="Pantau request, token, projected cost, dan aktivitas model dari project kamu."
          actions={
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-[13px] font-medium hover:bg-slate-50 transition-colors">
                <span>June 2026</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
              <button className="bg-white border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-[13px] font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
                <Download className="w-4 h-4" /> Export
              </button>
            </div>
          }
        />
        
        <p className="text-[12px] text-slate-400 mb-6 bg-slate-50 border border-slate-200/60 p-2.5 rounded-xl">
          Data bisa terlambat beberapa menit. Cost adalah estimasi berdasarkan request yang melewati Token-in. Biaya aktual tetap mengikuti provider yang kamu connect.
        </p>

        {/* Tabs */}
        <div className="flex items-center gap-6 border-b border-slate-200 mb-8">
          {(["Cost", "Activity"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "pb-3 text-[14px] font-medium transition-colors relative",
                activeTab === tab ? "text-[#0a152d]" : "text-slate-500 hover:text-slate-700"
              )}
            >
              {tab}
              {activeTab === tab && (
                <motion.div 
                  layoutId="usageTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0a152d] rounded-t-full"
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "Cost" ? (
            <motion.div 
              key="Cost"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <SectionCard className="p-5 flex flex-col items-start gap-1 w-full max-w-sm">
                <span className="text-[13px] font-medium text-slate-500">Projected Cost</span>
                <span className="text-3xl font-display font-semibold text-[#0a152d] tracking-tight">$0.18 <span className="text-sm font-medium text-slate-400">USD</span></span>
                <span className="text-[12px] text-slate-400 mt-1">Estimasi bulan ini</span>
              </SectionCard>

              <div className="space-y-6">
                {aliasUsage.map((alias, i) => (
                  <div key={i} className="flex flex-col gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
                        <code className="bg-slate-100 text-[#0f172a] font-mono text-[12px] sm:text-[13px] px-1.5 py-0.5 rounded shrink-0">{alias.alias}</code>
                        <span className="text-slate-400">—</span>
                        <span className="text-[12px] sm:text-[13px] font-medium text-slate-700 truncate">{alias.provider}</span>
                        <span className="text-slate-400">/</span>
                        <span className="text-[12px] sm:text-[13px] text-slate-500 truncate">{alias.model}</span>
                      </div>
                      <div className="flex items-baseline gap-1 bg-green-50 px-2 py-1 rounded-lg border border-green-100 self-start sm:self-auto shrink-0">
                        <span className="text-[11px] sm:text-[12px] font-medium text-green-700">Cost:</span>
                        <span className="text-[12px] sm:text-[13px] font-bold text-green-800">{alias.cost}</span>
                      </div>
                    </div>
                    
                    <SectionCard className="h-[260px] p-4 flex flex-col justify-end relative">
                      {alias.cost === "$0.00" && alias.provider === "Ollama" && (
                        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[1px] rounded-2xl">
                          <p className="text-[13px] font-medium text-slate-600 bg-white px-4 py-2 border border-slate-200 rounded-xl shadow-sm">
                            Ollama berjalan lokal. Token-in hanya mencatat aktivitas, bukan provider cost.
                          </p>
                        </div>
                      )}
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={dailyUsage} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                          <XAxis 
                            dataKey="date" 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 11, fill: '#94a3b8' }}
                            dy={10}
                            minTickGap={30}
                          />
                          <YAxis 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 11, fill: '#94a3b8' }}
                            tickFormatter={(val) => "$" + val}
                          />
                          <Tooltip 
                            cursor={{ fill: 'transparent' }}
                            content={({ active, payload }) => {
                              if (active && payload && payload.length) {
                                return (
                                  <div className="bg-white border border-slate-200 p-2 rounded-xl shadow-lg">
                                    <p className="text-[11px] font-medium text-slate-500 mb-1">{payload[0].payload.date}</p>
                                    <p className="text-[13px] font-bold text-[#0a152d]">
                                      Cost: $\{(payload[0].value as number).toFixed(3)}
                                    </p>
                                  </div>
                                );
                              }
                              return null;
                            }}
                          />
                          <Bar dataKey="cost" fill={alias.color} radius={[4, 4, 0, 0]} maxBarSize={40} />
                        </BarChart>
                      </ResponsiveContainer>
                    </SectionCard>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="Activity"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="space-y-12"
            >
              {aliasUsage.map((alias, i) => (
                <div key={i} className="space-y-4">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 border-b border-slate-100 pb-2">
                     <code className="bg-slate-100 text-[#0f172a] font-mono text-[12px] sm:text-[13px] px-1.5 py-0.5 rounded leading-tight">{alias.alias}</code>
                     <span className="text-slate-400 text-xs">—</span>
                     <span className="text-[12px] sm:text-[13px] font-medium text-slate-700 truncate leading-tight">{alias.provider}</span>
                     <span className="text-slate-400 text-xs">/</span>
                     <span className="text-[11px] sm:text-[12px] text-slate-500 font-mono truncate leading-tight">{alias.model}</span>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    
                    {/* Requests Chart */}
                    <SectionCard className="col-span-1 lg:col-span-5 h-[280px] p-4 flex flex-col">
                      <span className="text-[12px] font-medium text-slate-500 mb-4 block">Requests</span>
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={dailyUsage} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                          <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} dy={10} minTickGap={35} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                          <Tooltip 
                            cursor={{ fill: 'transparent' }}
                            content={({ active, payload }) => {
                              if (active && payload && payload.length) {
                                return (
                                  <div className="bg-white border border-slate-200 px-3 py-2 rounded-xl shadow-lg">
                                    <p className="text-[11px] font-medium text-slate-500 mb-1">{payload[0].payload.date}</p>
                                    <p className="text-[13px] font-bold text-[#0a152d]">
                                      {payload[0].value} Requests
                                    </p>
                                  </div>
                                );
                              }
                              return null;
                            }}
                          />
                          <Bar dataKey="requests" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={30} />
                        </BarChart>
                      </ResponsiveContainer>
                    </SectionCard>

                    {/* Tokens Chart */}
                    <SectionCard className="col-span-1 lg:col-span-4 h-[280px] p-4 flex flex-col">
                      <span className="text-[12px] font-medium text-slate-500 mb-4 block">Tokens</span>
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={dailyUsage} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                          <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} dy={10} minTickGap={35} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                          <Tooltip 
                            cursor={{ fill: 'transparent' }}
                            content={({ active, payload }) => {
                              if (active && payload && payload.length) {
                                return (
                                  <div className="bg-white border border-slate-200 px-3 py-2 rounded-xl shadow-lg">
                                    <p className="text-[11px] font-medium text-slate-500 mb-1">{payload[0].payload.date}</p>
                                    <p className="text-[13px] font-bold text-indigo-600">Input: {payload[0].value}</p>
                                    {payload[1] && <p className="text-[13px] font-bold text-sky-500">Output: {payload[1].value}</p>}
                                  </div>
                                );
                              }
                              return null;
                            }}
                          />
                          <Bar dataKey="inputTokens" stackId="a" fill="#4f46e5" radius={[0, 0, 0, 0]} maxBarSize={30} />
                          <Bar dataKey="outputTokens" stackId="a" fill="#0ea5e9" radius={[4, 4, 0, 0]} maxBarSize={30} />
                        </BarChart>
                      </ResponsiveContainer>
                    </SectionCard>

                    {/* Request Count Sources */}
                    <SectionCard className="col-span-1 lg:col-span-3 h-[280px] p-5 flex flex-col overflow-y-auto">
                      <span className="text-[12px] font-medium text-slate-500 mb-4 block shrink-0">Request Sources</span>
                      <div className="space-y-5 text-[13px]">
                        <div>
                          <div className="flex justify-between text-slate-500 mb-2 font-medium text-[11px] uppercase tracking-wider">
                            <span>Playground</span>
                            <span>{requestSources.playground}</span>
                          </div>
                        </div>

                        <div>
                          <div className="text-slate-500 mb-2 font-medium text-[11px] uppercase tracking-wider border-b border-slate-100 pb-1">API Key</div>
                          <ul className="space-y-1.5">
                            {requestSources.apiKeys.map(k => (
                              <li key={k.name} className="flex justify-between">
                                <span className="font-mono text-slate-700 bg-slate-50 px-1 rounded">{k.name}</span>
                                <span className="text-slate-600 font-medium">{k.count}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <div className="text-slate-500 mb-2 font-medium text-[11px] uppercase tracking-wider border-b border-slate-100 pb-1">App Envs</div>
                           <ul className="space-y-1.5">
                            {requestSources.apps.map(a => (
                              <li key={a.name} className="flex justify-between">
                                <span className="font-mono text-slate-700 bg-slate-50 px-1 rounded">{a.name}</span>
                                <span className="text-slate-600 font-medium">{a.count}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </SectionCard>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </ContentWrapper>
    </PageTransition>
  );
}

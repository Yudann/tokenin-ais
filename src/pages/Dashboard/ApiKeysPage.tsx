import React, { useState } from "react";
import { Plus, Copy, RefreshCw, Trash2, ShieldAlert, Key, Check, AlertTriangle, CheckCircle2, Sparkles, Server } from "lucide-react";
import { PageTransition } from "../../components/dashboard/page-transition";
import { ContentWrapper } from "../../components/dashboard/content-wrapper";
import { DashboardHeader } from "../../components/dashboard/dashboard-header";
import { SectionCard } from "../../components/dashboard/section-card";
import { CopyButton } from "../../components/ui/CopyButton";
import { useToast } from "../../components/ui/Toast";
import { ConfirmDialog } from "../../components/ui/Modal";

const initialKeys = [
  { id: 1, name: "Production Key", keyStr: "tin_live_8f3d1e9a2c_prod", project: "Webuildy AI", source: "App", created: "Jun 1, 2026", lastUsed: "Just now", status: "Active" },
  { id: 2, name: "Playground Key", keyStr: "tin_test_j3k8m9p4q2_play", project: "Webuildy AI", source: "Playground", created: "Jun 2, 2026", lastUsed: "2 days ago", status: "Active" },
  { id: 3, name: "Meuz Key", keyStr: "tin_live_5v7x2y1z9w_meuz", project: "Webuildy AI", source: "App", created: "Jun 10, 2026", lastUsed: "Never", status: "Active" },
];

export function ApiKeysPage() {
  const toast = useToast();
  const [keysList, setKeysList] = useState(initialKeys);

  // States for Confirm Dialogs
  const [rotationKeyId, setRotationKeyId] = useState<number | null>(null);
  const [revokeKeyId, setRevokeKeyId] = useState<number | null>(null);

  const maskKey = (str: string) => {
    return `${str.substring(0, 9)}••••••••`;
  };

  const handleTriggerCreateKey = () => {
    window.dispatchEvent(new CustomEvent("open-modal", { detail: { type: "create-key" } }));
  };

  const executeRotate = () => {
    if (rotationKeyId === null) return;
    const targetKey = keysList.find(k => k.id === rotationKeyId);
    if (!targetKey) return;

    const randomSuffix = Math.random().toString(36).substring(2, 12);
    setKeysList(prev => prev.map(k => {
      if (k.id === rotationKeyId) {
        const prefix = k.source === "Playground" ? "tin_test_" : "tin_live_";
        return {
          ...k,
          keyStr: `${prefix}${randomSuffix}_rotated`,
          lastUsed: "Never"
        };
      }
      return k;
    }));

    toast.success("API Key Berhasil Dirotasi", `Token key "${targetKey.name}" telah diperbarui.`);
    setRotationKeyId(null);
  };

  const executeRevoke = () => {
    if (revokeKeyId === null) return;
    const targetKey = keysList.find(k => k.id === revokeKeyId);
    if (!targetKey) return;

    setKeysList(prev => prev.filter(k => k.id !== revokeKeyId));
    toast.success("Key Dicabut (Revoked)", `Token key "${targetKey.name}" telah dihancurkan.`);
    setRevokeKeyId(null);
  };

  return (
    <PageTransition className="w-full">
      <ContentWrapper>
        <DashboardHeader 
          title="API Keys" 
          subtitle="Buat dan kelola Gateway API Key untuk project kamu."
          actions={
            <div className="flex items-center gap-3">
               <button className="text-[13px] font-semibold text-slate-500 hover:text-slate-800 transition-colors">Docs</button>
               <button 
                 onClick={handleTriggerCreateKey}
                 className="bg-[#0a152d] text-white px-4 py-2 rounded-[10px] text-[13px] font-semibold hover:bg-[#13203d] transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
               >
                  <Plus className="w-4 h-4" strokeWidth={2.5} /> Create API Key
               </button>
            </div>
          }
        />

        <div className="bg-amber-50 border border-amber-200/50 p-4 rounded-2xl flex gap-3 mb-6 items-start">
           <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
           <div>
             <h4 className="text-[13px] font-semibold text-amber-900 leading-tight">Security Notice</h4>
             <p className="text-xs text-amber-800 mt-1 leading-relaxed">
               Jangan gantungkan credential key di client component. Simpan di <code className="bg-amber-100 px-1.5 py-0.5 rounded font-mono text-[11px] font-bold">.env.local</code> atau environment variable server. Token-in me-rutekan request melalui gateway terenkripsi.
             </p>
           </div>
        </div>

        <SectionCard noPadding className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[rgba(148,163,184,0.12)] bg-[#f8fafc]">
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Name</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Key</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Project</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Source</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Created</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Last Used</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Status</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(148,163,184,0.12)]">
                {keysList.map((k) => (
                  <tr key={k.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-5 py-3.5 text-[13px] font-semibold text-slate-800">{k.name}</td>
                    <td className="px-5 py-3.5 text-[13px] font-mono text-slate-505 select-none font-semibold">
                      <div className="flex items-center gap-2">
                        <span className="font-mono">{maskKey(k.keyStr)}</span>
                        <CopyButton value={k.keyStr} label={k.name} className="h-6 w-6" />
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-[13px] text-slate-650 font-semibold">{k.project}</td>
                    <td className="px-5 py-3.5 text-[13px] text-slate-600">
                      <span className={`inline-flex px-2 py-0.5 rounded-lg text-[10px] font-bold ${k.source === "Playground" ? "bg-purple-100 text-purple-700" : "bg-sky-100 text-sky-700"}`}>
                        {k.source}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-[13px] text-slate-500 font-medium">{k.created}</td>
                    <td className="px-5 py-3.5 text-[13px] text-slate-500 font-medium">{k.lastUsed}</td>
                    <td className="px-5 py-3.5">
                       <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg text-[10px] font-bold bg-green-50 text-green-700 border border-green-200/60">
                         {k.status}
                       </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-medium">
                       <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button 
                           onClick={() => setRotationKeyId(k.id)}
                           className="p-1.5 text-slate-400 hover:text-[#0a152d] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer" 
                           title="Rotate (Generate New Value)"
                         >
                           <RefreshCw className="w-4 h-4" />
                         </button>
                         <button 
                           onClick={() => setRevokeKeyId(k.id)}
                           className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer" 
                           title="Revoke (Delete)"
                         >
                           <Trash2 className="w-4 h-4" />
                         </button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* ================= CONFIRM DIALOG: ROTATE KEY ================= */}
        <ConfirmDialog
          open={rotationKeyId !== null}
          onOpenChange={(open) => !open && setRotationKeyId(null)}
          title="Rotate API Gateway Key"
          description={`Apakah Anda yakin ingin merotasi key ini? Token lama akan langsung kehilangan akses, dan Anda akan menerima token key baru.`}
          actionLabel="Rotate Key"
          variant="warning"
          onAction={executeRotate}
        />

        {/* ================= CONFIRM DIALOG: REVOKE KEY ================= */}
        <ConfirmDialog
          open={revokeKeyId !== null}
          onOpenChange={(open) => !open && setRevokeKeyId(null)}
          title="Revoke API Gateway Key"
          description="Apakah Anda yakin ingin mematikan (revoke) key ini? Proses ini permanen dan aplikasi client Anda yang menggunakan key ini akan langsung gagal melakukan request API."
          actionLabel="Revoke & Hapus"
          variant="danger"
          onAction={executeRevoke}
        />

      </ContentWrapper>
    </PageTransition>
  );
}

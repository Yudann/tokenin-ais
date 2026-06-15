import React, { useState } from "react";
import { Plus, Boxes, ArrowRight, Settings, Trash2, FolderPen, Key, MoreHorizontal, Copy } from "lucide-react";
import { PageTransition } from "../../components/dashboard/page-transition";
import { ContentWrapper } from "../../components/dashboard/content-wrapper";
import { DashboardHeader } from "../../components/dashboard/dashboard-header";
import { SectionCard } from "../../components/dashboard/section-card";
import { Dropdown, DropdownItem, DropdownSeparator } from "../../components/ui/Dropdown";
import { ConfirmDialog } from "../../components/ui/Modal";
import { useToast } from "../../components/ui/Toast";

const initialProjects = [
  { id: 1, slug: "webuildy-ai", name: "Webuildy AI", env: "Production", providers: 2, keys: 3, requests: "1,248", active: "Just now", status: "Active" },
  { id: 2, slug: "portfolio-bot", name: "Portfolio Bot", env: "Development", providers: 1, keys: 1, requests: "42", active: "2 days ago", status: "Active" },
  { id: 3, slug: "client-demo", name: "Client Demo", env: "Staging", providers: 3, keys: 2, requests: "890", active: "1 hr ago", status: "Active" },
  { id: 4, slug: "internal-support", name: "Internal Support", env: "Production", providers: 1, keys: 4, requests: "12,400", active: "5m ago", status: "Active" },
];

export function ProjectsPage() {
  const toast = useToast();
  const [projects, setProjects] = useState(initialProjects);
  const [deleteProjectId, setDeleteProjectId] = useState<number | null>(null);

  const handleTriggerCreateProject = () => {
    window.dispatchEvent(new CustomEvent("open-modal", { detail: { type: "create-project" } }));
  };

  const handleCopySlug = (slug: string) => {
    navigator.clipboard.writeText(slug).then(() => {
      toast.success("Slug Copied", `Project slug "${slug}" berhasil disalin.`);
    });
  };

  const handleDeleteExecute = () => {
    if (deleteProjectId === null) return;
    const target = projects.find(p => p.id === deleteProjectId);
    if (!target) return;

    setProjects(prev => prev.filter(p => p.id !== deleteProjectId));
    toast.success("Project Dihapus", `Project "${target.name}" beserta datanya telah dihapus.`);
    setDeleteProjectId(null);
  };

  return (
    <PageTransition className="w-full">
      <ContentWrapper>
        <DashboardHeader 
          title="Projects" 
          subtitle="Pisahkan usage, logs, provider, dan key untuk tiap aplikasi."
          actions={
            <button 
              onClick={handleTriggerCreateProject}
              className="bg-[#0a152d] text-white px-4 py-2 rounded-[10px] text-[13px] font-semibold hover:bg-[#13203d] transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" strokeWidth={2.5} /> Create Project
            </button>
          }
        />

        <SectionCard noPadding className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[rgba(148,163,184,0.12)] bg-[#f8fafc]">
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Project Name</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Environment</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Providers</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">API Keys</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Requests (Month)</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500">Status</th>
                  <th className="px-5 py-3 text-[12px] font-medium text-slate-500 text-right">Settings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(148,163,184,0.12)]">
                {projects.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group cursor-pointer">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center border border-indigo-100">
                           <Boxes className="w-4 h-4 text-indigo-500" />
                         </div>
                         <div className="flex flex-col">
                           <span className="text-[13px] font-bold text-slate-800">{p.name}</span>
                           <span className="text-[10px] text-slate-400 font-mono font-bold mt-0.5">{p.slug}</span>
                         </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-[13px] text-slate-600 font-medium">{p.env}</td>
                    <td className="px-5 py-3.5 text-[13px] text-slate-600 font-bold">{p.providers}</td>
                    <td className="px-5 py-3.5 text-[13px] text-slate-600 font-bold">{p.keys}</td>
                    <td className="px-5 py-3.5 text-[13px] text-slate-650 font-mono font-bold">{p.requests}</td>
                    <td className="px-5 py-3.5">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg text-[10px] font-bold bg-green-50 text-green-700 border border-green-200/60">
                          {p.status}
                        </span>
                    </td>
                    <td className="px-5 py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                       {/* Settings Action Menu using custom Dropdown system */}
                       <Dropdown
                         trigger={
                           <button className="p-1.5 text-slate-400 hover:text-[#0a152d] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center">
                             <MoreHorizontal className="w-4.5 h-4.5" />
                           </button>
                         }
                         align="right"
                         dropdownClassName="w-44"
                       >
                         <DropdownItem onClick={() => handleCopySlug(p.slug)}>
                           <Copy className="w-4 h-4 text-slate-400" /> Copy ID Slug
                         </DropdownItem>
                         <DropdownItem onClick={() => toast.info("Project Settings", `Membuka pengaturan project: ${p.name}`)}>
                           <FolderPen className="w-4 h-4 text-slate-400" /> Rename Project
                         </DropdownItem>
                         <DropdownSeparator />
                         <DropdownItem onClick={() => setDeleteProjectId(p.id)} danger>
                           <Trash2 className="w-4 h-4" /> Delete Project
                         </DropdownItem>
                       </Dropdown>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* ================= CONFIRM DIALOG: DELETE PROJECT ================= */}
        <ConfirmDialog
          open={deleteProjectId !== null}
          onOpenChange={(open) => !open && setDeleteProjectId(null)}
          title="Delete Workspace Project"
          description="Apakah Anda yakin ingin menghapus project ini? Penghapusan ini bersifat permanen. Seluruh API key, configuration alias, routing rules, dan analytics requests akan dihapus selamanya."
          actionLabel="Yes, delete project"
          variant="danger"
          onAction={handleDeleteExecute}
        />

      </ContentWrapper>
    </PageTransition>
  );
}

import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { DashboardShell } from "../../components/dashboard/dashboard-shell";
import { OverviewPage } from "./OverviewPage";
import { UsagePage } from "./UsagePage";
import { ProjectsPage } from "./ProjectsPage";
import { ApiKeysPage } from "./ApiKeysPage";
import { ProvidersPage } from "./ProvidersPage";
import { PlaygroundPage } from "./PlaygroundPage";
import { LogsPage } from "./LogsPage";
import { SettingsPage } from "./SettingsPage";
import { AnimatePresence } from "motion/react";

// Design System elements
import { Modal } from "../../components/ui/Modal";
import { CommandPalette } from "../../components/ui/CommandPalette";
import { CustomSelect, Popover } from "../../components/ui/Dropdown";
import { FormField, TextInput, PasswordInput, Textarea, Switch, Checkbox } from "../../components/ui/FormElements";
import { CopyButton } from "../../components/ui/CopyButton";
import { useToast } from "../../components/ui/Toast";
import { Key, Sparkles, Server, Globe, HelpCircle } from "lucide-react";

export default function Dashboard() {
  const location = useLocation();
  const toast = useToast();

  // General dialog toggles
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [modalType, setModalType] = useState<"project" | "key" | "provider" | "alias" | null>(null);

  // 1. Create Project Form State
  const [projectName, setProjectName] = useState("");
  const [projectSlug, setProjectSlug] = useState("");
  const [projectEnv, setProjectEnv] = useState("Production");
  const [projectDesc, setProjectDesc] = useState("");

  // 2. Create Key Form State
  const [keyStep, setKeyStep] = useState(1); // 1: form, 2: generated key screen
  const [generatedKeyValue, setGeneratedKeyValue] = useState("");
  const [keyName, setKeyName] = useState("");
  const [keyProject, setKeyProject] = useState("Webuildy AI");
  const [keyEnv, setKeyEnv] = useState("Production");
  const [keySource, setKeySource] = useState("App");
  const [keyExpire, setKeyExpire] = useState("Never");

  // 3. Connect Provider State
  const [providerType, setProviderType] = useState("Gemini");
  const [provKeyName, setProvKeyName] = useState("");
  const [provApiKey, setProvApiKey] = useState("");
  const [provBaseUrl, setProvBaseUrl] = useState("");
  const [provProject, setProvProject] = useState("Webuildy AI");
  const [provTestConn, setProvTestConn] = useState(true);

  // 4. Model Alias State
  const [aliasName, setAliasName] = useState("");
  const [aliasUseCase, setAliasUseCase] = useState("Chat ringan");
  const [aliasPrimaryProv, setAliasPrimaryProv] = useState("Groq");
  const [aliasPrimaryModel, setAliasPrimaryModel] = useState("llama-3.3-70b");
  const [aliasFallbackProv, setAliasFallbackProv] = useState("OpenRouter");
  const [aliasFallbackModel, setAliasFallbackModel] = useState("qwen-2.5-coder-72b");
  const [aliasTimeout, setAliasTimeout] = useState("20s");
  const [aliasEnableFallback, setAliasEnableFallback] = useState(true);

  // Listen to open-modal dispatcher events
  useEffect(() => {
    const handleOpenModal = (e: Event) => {
      const customEvent = e as CustomEvent;
      const type = customEvent.detail?.type;
      if (type === "create-project") setModalType("project");
      if (type === "create-key") {
        setKeyStep(1);
        setModalType("key");
      }
      if (type === "connect-provider") setModalType("provider");
      if (type === "create-alias") setModalType("alias");
    };

    window.addEventListener("open-modal", handleOpenModal);
    return () => window.removeEventListener("open-modal", handleOpenModal);
  }, []);

  // Sync Slug automatically with Name in Create Project
  useEffect(() => {
    setProjectSlug(
      projectName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "")
    );
  }, [projectName]);

  // Submit handers
  const handleProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectName.trim()) return;

    toast.success("Project berhasil dibuat", `Project "${projectName}" siap dikelola.`);
    setModalType(null);
    // Reset form
    setProjectName("");
    setProjectEnv("Production");
    setProjectDesc("");
  };

  const handleKeySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyName.trim()) return;

    const randomSuffix = Math.random().toString(36).substring(2, 17);
    const prefix = keySource === "Playground" ? "tin_test_" : "tin_live_";
    setGeneratedKeyValue(`${prefix}${randomSuffix}`);
    setKeyStep(2);
    toast.success("API Gateway Key dibuat!", "Salin token secret sebelum dialog ditutup.");
  };

  const handleProviderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!provApiKey && providerType !== "Ollama") {
      toast.error("Lengkapi API Key", "API Key wajib diisi untuk provider cloud.");
      return;
    }

    if (provTestConn) {
      toast.info("Gating connection test...", "Menguji integrasi handshake ke endpoint.");
      setTimeout(() => {
        toast.success("Koneksi Provider terhubung!", `Provider ${providerType} siap dialias.`);
        setModalType(null);
      }, 1000);
    } else {
      toast.success("Provider berhasil disimpan.");
      setModalType(null);
    }

    // Reset forms
    setProvKeyName("");
    setProvApiKey("");
    setProvBaseUrl("");
  };

  const handleAliasSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aliasName.trim()) return;

    toast.success("Alias berhasil didefinisikan", `Routing alias "${aliasName}" siap mengarah ke ${aliasPrimaryProv}.`);
    setModalType(null);
    setAliasName("");
  };

  const envOptions = [
    { value: "Production", label: "Production" },
    { value: "Staging", label: "Staging" },
    { value: "Development", label: "Development" },
  ];

  const projectOptions = [
    { value: "Webuildy AI", label: "Webuildy AI" },
    { value: "Portfolio Bot", label: "Portfolio Bot" },
    { value: "Client Demo", label: "Client Demo" },
    { value: "Internal Support", label: "Internal Support" },
  ];

  const providerOptions = [
    { value: "Gemini", label: "Gemini" },
    { value: "Groq", label: "Groq" },
    { value: "OpenRouter", label: "OpenRouter" },
    { value: "OpenAI", label: "OpenAI" },
    { value: "Anthropic", label: "Anthropic" },
    { value: "Ollama", label: "Ollama (Lokal)" },
    { value: "Qwen", label: "Qwen" },
    { value: "Kimi", label: "Kimi" },
    { value: "DeepSeek", label: "DeepSeek" },
  ];

  const useCaseOptions = [
    { value: "Chat ringan", label: "Chat Ringan / Conversation" },
    { value: "Code", label: "Code Generation" },
    { value: "Reasoning", label: "Reasoning & Math" },
    { value: "Vision", label: "Vision & Imaging" },
    { value: "Local", label: "Local Deployment" },
  ];

  const timeoutOptions = [
    { value: "10s", label: "10 seconds" },
    { value: "20s", label: "20 seconds" },
    { value: "30s", label: "30 seconds" },
  ];

  return (
    <DashboardShell>
      {/* Dynamic Subpages Routing */}
      <AnimatePresence mode="wait">
        <Routes location={location}>
          <Route path="/" element={<OverviewPage key={location.pathname} />} />
          <Route path="/usage" element={<UsagePage key={location.pathname} />} />
          <Route path="/projects" element={<ProjectsPage key={location.pathname} />} />
          <Route path="/api-keys" element={<ApiKeysPage key={location.pathname} />} />
          <Route path="/providers" element={<ProvidersPage key={location.pathname} />} />
          <Route path="/playground" element={<PlaygroundPage key={location.pathname} />} />
          <Route path="/logs" element={<LogsPage key={location.pathname} />} />
          <Route path="/settings" element={<SettingsPage key={location.pathname} />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AnimatePresence>

      {/* Global Cmd + K Command Palette */}
      <CommandPalette
        open={isCommandOpen}
        onOpenChange={setIsCommandOpen}
        onCreateProject={() => setModalType("project")}
        onCreateApiKey={() => { setKeyStep(1); setModalType("key"); }}
        onConnectProvider={() => setModalType("provider")}
        onCreateAlias={() => setModalType("alias")}
      />

      {/* ================= MODAL: CREATE PROJECT ================= */}
      <Modal
        open={modalType === "project"}
        onOpenChange={(open) => !open && setModalType(null)}
        title="Create Project"
        description="Pisahkan API key, provider, logs, dan alias untuk tiap aplikasi atau environment."
        size="md"
        footer={
          <>
            <button
              onClick={() => setModalType(null)}
              className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-[13px] font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleProjectSubmit}
              disabled={!projectName.trim()}
              className="inline-flex h-9 items-center justify-center rounded-xl bg-[#0a152d] px-4 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#13203d] active:scale-[0.98] disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed cursor-pointer"
            >
              Create Project
            </button>
          </>
        }
      >
        <form onSubmit={handleProjectSubmit} className="space-y-4">
          <FormField label="Project Name" required>
            <TextInput
              placeholder="Webuildy AI"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              required
            />
          </FormField>

          <FormField
            label="Slug"
            hint="Dipakai untuk identifikasi internal project."
          >
            <TextInput
              value={projectSlug}
              readOnly
              className="bg-slate-50 border-slate-100 text-slate-500 font-mono text-xs cursor-not-allowed"
            />
          </FormField>

          <FormField label="Environment">
            <CustomSelect
              value={projectEnv}
              onChange={setProjectEnv}
              options={envOptions}
            />
          </FormField>

          <FormField label="Description (Optional)">
            <Textarea
              placeholder="Berikan keterangan singkat fungsionalitas workspace ini..."
              value={projectDesc}
              onChange={(e) => setProjectDesc(e.target.value)}
            />
          </FormField>
        </form>
      </Modal>

      {/* ================= MODAL: CREATE API KEY ================= */}
      <Modal
        open={modalType === "key"}
        onOpenChange={(open) => !open && setModalType(null)}
        title="Create Gateway API Key"
        description="Gateway key ini dipakai aplikasi kamu untuk mengirim request ke Token-in."
        size="md"
        footer={
          keyStep === 1 ? (
            <>
              <button
                onClick={() => setModalType(null)}
                className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-[13px] font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleKeySubmit}
                disabled={!keyName.trim()}
                className="inline-flex h-9 items-center justify-center rounded-xl bg-[#0a152d] px-4 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#13203d] disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed cursor-pointer"
              >
                Create Key
              </button>
            </>
          ) : (
            <button
              onClick={() => setModalType(null)}
              className="inline-flex h-9 items-center justify-center rounded-xl bg-[#0a152d] px-5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#13203d] cursor-pointer"
            >
              Selesai & Tutup
            </button>
          )
        }
      >
        {keyStep === 1 ? (
          <form onSubmit={handleKeySubmit} className="space-y-4">
            <FormField label="Key Name" required>
              <TextInput
                placeholder="Productive Server Key"
                value={keyName}
                onChange={(e) => setKeyName(e.target.value)}
                required
              />
            </FormField>

            <FormField label="Project Scope">
              <CustomSelect
                value={keyProject}
                onChange={setKeyProject}
                options={projectOptions}
              />
            </FormField>

            <FormField label="Environment">
              <CustomSelect
                value={keyEnv}
                onChange={setKeyEnv}
                options={envOptions}
              />
            </FormField>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="Source Category">
                <CustomSelect
                  value={keySource}
                  onChange={setKeySource}
                  options={[
                    { value: "App", label: "App Server" },
                    { value: "Playground", label: "Playground" },
                    { value: "Server", label: "Server Logic" },
                  ]}
                />
              </FormField>

              <FormField label="Expiration">
                <CustomSelect
                  value={keyExpire}
                  onChange={setKeyExpire}
                  options={[
                    { value: "Never", label: "Never (Saran)" },
                    { value: "30 days", label: "30 Days" },
                    { value: "90 days", label: "90 Days" },
                  ]}
                />
              </FormField>
            </div>

            <div className="bg-amber-50 border border-amber-200/50 p-4 rounded-2xl flex items-start gap-2.5 mt-2 text-amber-900 leading-normal">
              <Key className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="font-semibold text-[13px]">Server-side restriction</strong>
                <p className="mt-0.5 text-xs text-amber-800 leading-normal">
                  Gateway key hanya boleh disimpan di server-side environment. Jangan expose key ini di client component atau browser bundle.
                </p>
              </div>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl text-emerald-900 leading-normal">
              <strong className="font-semibold text-[13px] block">API Key berhasil digenerate!</strong>
              <p className="text-xs text-emerald-800 mt-0.5 leading-normal">
                Untuk menjaga privasi dan keamanan akun, Anda hanya dapat melihat secret key ini **satu kali**. Simpan sekarang sebelum Anda menutup dialog ini.
              </p>
            </div>

            <FormField label="API Gateway Secret Key">
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={generatedKeyValue}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-mono text-[13px] text-slate-800 flex-1 outline-none"
                />
                <CopyButton value={generatedKeyValue} label="Gateway Key" className="h-11 w-11" />
              </div>
            </FormField>
          </div>
        )}
      </Modal>

      {/* ================= MODAL: CONNECT PROVIDER ================= */}
      <Modal
        open={modalType === "provider"}
        onOpenChange={(open) => !open && setModalType(null)}
        title="Connect Provider"
        description="Hubungkan API key model provider milikmu untuk mendelegasikan request secara optimal."
        size="lg"
        footer={
          <>
            <button
              onClick={() => setModalType(null)}
              className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-[13px] font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleProviderSubmit}
              className="inline-flex h-9 items-center justify-center rounded-xl bg-[#0a152d] px-4 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#13203d] active:scale-[0.98] cursor-pointer"
            >
              Save Provider
            </button>
          </>
        }
      >
        <form onSubmit={handleProviderSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Pilih Provider" required>
              <CustomSelect
                value={providerType}
                onChange={setProviderType}
                options={providerOptions}
              />
            </FormField>

            <FormField label="Nama Key" required>
              <TextInput
                placeholder="e.g. Production Key"
                value={provKeyName}
                onChange={(e) => setProvKeyName(e.target.value)}
                required
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Target Project">
              <CustomSelect
                value={provProject}
                onChange={setProvProject}
                options={projectOptions}
              />
            </FormField>

            <FormField label="Custom base URL (Optional)">
              <TextInput
                placeholder={providerType === "Ollama" ? "http://localhost:11434" : "https://api.yourproxy.com/v1"}
                value={provBaseUrl}
                onChange={(e) => setProvBaseUrl(e.target.value)}
              />
            </FormField>
          </div>

          {providerType !== "Ollama" ? (
            <FormField label="API Key Credentials Input" required>
              <PasswordInput
                placeholder="Masukkan API key dari console provider..."
                value={provApiKey}
                onChange={(e) => setProvApiKey(e.target.value)}
              />
            </FormField>
          ) : (
            <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-2xl text-xs text-indigo-900 leading-relaxed block">
              <strong>Ollama Local Service</strong>
              <p className="mt-1">
                Ollama berjalan aman di mesin lokal. Pastikan server gateway dapat me-resolve base URL endpoint (e.g. localhost atau reverse proxy tunnel) dengan stabil.
              </p>
            </div>
          )}

          {/* Connected Provider Visual Preview */}
          <div className="border border-slate-100 bg-[#fbfcff] rounded-2xl p-4 flex justify-between items-center mt-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                <Server className="w-5 h-5 text-indigo-500" />
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-800 block">Endpoint Target</span>
                <span className="text-[11.5px] text-slate-500 font-mono">
                  {providerType === "Groq" ? "api.groq.com/openai/v1" : 
                   providerType === "Gemini" ? "generativelanguage.googleapis.com" : 
                   providerType === "Ollama" ? "localhost:11434" : "api.moonshot.cn"}
                </span>
              </div>
            </div>
            <span className="text-[11px] font-semibold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-lg border border-emerald-200/50">
              Free-Tier Supported
            </span>
          </div>

          <div className="pt-2">
            <Checkbox
              label="Test connection after saving"
              description="Verifikasi validitas payload handshake ke cloud endpoint sebelum modal berlabuh."
              checked={provTestConn}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProvTestConn(e.target.checked)}
            />
          </div>
        </form>
      </Modal>

      {/* ================= MODAL: CREATE MODEL ALIAS ================= */}
      <Modal
        open={modalType === "alias"}
        onOpenChange={(open) => !open && setModalType(null)}
        title="Create Model Alias"
        description="Buat alias pintar agar aplikasi Anda fleksibel melompat tanpa terikat restriksi hardcoded satu provider."
        size="lg"
        footer={
          <>
            <button
              onClick={() => setModalType(null)}
              className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-[13px] font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleAliasSubmit}
              disabled={!aliasName.trim()}
              className="inline-flex h-9 items-center justify-center rounded-xl bg-[#0a152d] px-4 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#13203d] disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed cursor-pointer"
            >
              Create Alias
            </button>
          </>
        }
      >
        <form onSubmit={handleAliasSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Alias Name (e.g. client/fast)" required>
              <TextInput
                placeholder="free/fast"
                value={aliasName}
                onChange={(e) => setAliasName(e.target.value)}
                required
              />
            </FormField>

            <FormField label="Use Case Category">
              <CustomSelect
                value={aliasUseCase}
                onChange={setAliasUseCase}
                options={useCaseOptions}
              />
            </FormField>
          </div>

          {/* Primary models info selection */}
          <div className="grid grid-cols-2 gap-4 bg-slate-50/50 border border-slate-100 rounded-2xl p-4 relative">
            <div className="col-span-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              Primary Target model
            </div>
            <FormField label="Primary Provider">
              <CustomSelect
                value={aliasPrimaryProv}
                onChange={setAliasPrimaryProv}
                options={providerOptions}
              />
            </FormField>

            <FormField label="Primary Model ID">
              <TextInput
                value={aliasPrimaryModel}
                onChange={(e) => setAliasPrimaryModel(e.target.value)}
                placeholder="e.g. gemma-2-9b-it"
              />
            </FormField>
          </div>

          {/* Fallback models selection */}
          <div className="grid grid-cols-2 gap-4 bg-slate-50/50 border border-slate-100 rounded-2xl p-4 relative">
            <div className="col-span-2 flex justify-between items-center">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                Fallback router target
              </span>
              <Switch
                checked={aliasEnableFallback}
                onCheckedChange={setAliasEnableFallback}
                label="Fallback routing"
              />
            </div>
            
            {aliasEnableFallback && (
              <>
                <FormField label="Fallback Provider">
                  <CustomSelect
                    value={aliasFallbackProv}
                    onChange={setAliasFallbackProv}
                    options={providerOptions}
                  />
                </FormField>

                <FormField label="Fallback Model ID">
                  <TextInput
                    value={aliasFallbackModel}
                    onChange={(e) => setAliasFallbackModel(e.target.value)}
                    placeholder="e.g. qwen-72b-instruct"
                  />
                </FormField>
              </>
            )}
          </div>

          <FormField label="Timeout Gate">
            <CustomSelect
              value={aliasTimeout}
              onChange={setAliasTimeout}
              options={timeoutOptions}
            />
          </FormField>

          {/* Routing path visual flow preview block */}
          <div className="border border-indigo-100 bg-indigo-50/40 p-4 rounded-2xl space-y-2 mt-2">
            <span className="text-[11.5px] font-semibold text-indigo-900 block">Routing Flow Visualizer:</span>
            <div className="font-mono text-xs flex flex-wrap items-center gap-2 text-indigo-950 font-semibold bg-white p-2.5 rounded-xl border border-indigo-100/30 shadow-sm leading-normal">
              <span className="text-[#0a152d]">{aliasName || "(alias)"}</span>
              <span className="text-slate-400">&rarr;</span>
              <span className="bg-sky-50 text-sky-800 px-1.5 py-0.5 rounded">{aliasPrimaryProv} ({aliasPrimaryModel})</span>
              {aliasEnableFallback && (
                <>
                  <span className="text-slate-400">&rarr;</span>
                  <span className="bg-purple-50 text-purple-800 px-1.5 py-0.5 rounded">Fallback: {aliasFallbackProv} ({aliasFallbackModel})</span>
                </>
              )}
            </div>
          </div>
        </form>
      </Modal>
    </DashboardShell>
  );
}

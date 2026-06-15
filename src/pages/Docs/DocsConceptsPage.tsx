import { Layers3 } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { DocsCodeBlock } from "../../components/docs/DocsCodeBlock";

const toc = [
  { id: "project", title: "Project", level: 2 },
  { id: "gateway-api-key", title: "Gateway API Key", level: 2 },
  { id: "provider-connection", title: "Provider Connection", level: 2 },
  { id: "model-alias", title: "Model Alias", level: 2 },
  { id: "routing", title: "Routing", level: 2 },
  { id: "fallback", title: "Fallback", level: 2 },
  { id: "logs", title: "Logs", level: 2 },
  { id: "diagram-alur", title: "Diagram Alur", level: 2 },
];

export function DocsConceptsPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Konsep utama Token-in"
        description="Pelajari istilah dan entitas yang digunakan di dalam Token-in."
        icon={Layers3}
      />

      <DocSection id="project" title="Project">
        <p>A workspace to separate app usage. Setiap project di Token-in mendefinisikan boundary yang memiliki API Keys, konfigurasi model alias, provider aslinya, serta log terpisah.</p>
      </DocSection>

      <DocSection id="gateway-api-key" title="Gateway API Key">
        <p>Sebuah API Key eksklusif milik project (diawali dengan <code className="bg-slate-100 rounded px-1 text-sm border">tin_live_...</code>) yang digunakan oleh aplikasi kamu di backend environment. Gateway Key tidak berhubungan langsung dengan saldo atau token limit provider aslinya, namun menjadi pintu pengaman dan identifikasi Token-in platform terhadap project-mu.</p>
      </DocSection>

      <DocSection id="provider-connection" title="Provider Connection">
        <p>Sebuah "brankas" enkripsi di mana user menyimpan Token/API key asli miliknya yang dari Groq, Gemini, OpenRouter, maupun provider AI lainnya. Token-in akan membaca connection data ini ketika sedang mengeksekusi routing di belakang.</p>
      </DocSection>

      <DocSection id="model-alias" title="Model Alias">
        <p>Nama proxy / nama alias manusia yang friendly digunakan di sisi frontend kamu menggantikan technical code provider-specific. Contoh: alih-alih hardcode <code>llama-3-70b-8192</code>, kamu menggunakan alias konseptual <code>free/fast</code>. Jika suatu hari Groq down, kamu hanya perlu mengubah target dari alias <code>free/fast</code> ke Gemini, tanpa harus deploy sistem kamu sama sekali.</p>
      </DocSection>

      <DocSection id="routing" title="Routing">
        <p>Sebuah mekanisme pengambilan keputusan di Token-in Gateway tentang API Provider mana yang akan diekusi berdasarkan request masuk (seperti berdasarkan model alias atau settingan fallback aturan).</p>
      </DocSection>

      <DocSection id="fallback" title="Fallback">
        <p>Fungsi pahlawan ketahanan sistem. Jika provider pertama timeout, atau memberikan response HTTP 429 Limit Exceeded tanpa quota sisa, Fallback memutuskan agar gateway Token-in mencoba provider / konfigurasi cadangan tanpa mengembalikan error ke aplikasi kamu.</p>
      </DocSection>

      <DocSection id="logs" title="Logs">
        <p>Perekaman historis (metadata & metrics tanpa payload sensitive default) pada tiap kali pengguna merutekan call lewat Token-in untuk kebutuhan identifikasi latency, rasio keberhasilan, dan tracking provider yang limit.</p>
      </DocSection>

      <DocSection id="diagram-alur" title="Diagram Alur">
        <div className="bg-slate-100 p-6 rounded-2xl border border-slate-200 my-6 overflow-x-auto shadow-inner">
          <pre className="font-mono text-[13px] text-slate-700 m-0">
{`Project
  │
  ├── Gateway API Key (digunakan app)
  │     │
  │     └──> Model Alias ("free/fast")
  │            │
  │            ├── [Primary] Provider Connection (Groq)
  │            │     └── Model asli: "llama-3-8b"
  │            │
  │            └── [Fallback] Provider Connection (Gemini)
  │                  └── Model asli: "gemini-1.5-flash"`}
          </pre>
        </div>

        <p><strong>Contoh kasus penggunaan alias:</strong></p>
        <ul className="list-disc pl-5 space-y-2 mt-4 text-slate-600">
          <li><code>free/fast</code> routes to Groq (small/fast model)</li>
          <li><code>free/code</code> routes to OpenRouter/Qwen/DeepSeek</li>
          <li><code>local/qwen</code> routes to local Ollama provider if configured</li>
        </ul>
      </DocSection>
    </DocsShell>
  );
}

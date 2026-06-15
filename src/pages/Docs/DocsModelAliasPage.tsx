import { Route } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { Callout, InlineCode } from "../../components/docs/Callout";

const toc = [
  { id: "tentang", title: "Apa itu Model Alias?", level: 2 },
  { id: "default-alias", title: "Default aliases", level: 2 },
  { id: "mapping", title: "Example mapping table", level: 2 },
  { id: "best-practices", title: "Best Practices", level: 2 },
];

export function DocsModelAliasPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Model Alias"
        description="Jembatani hardcoding ID spesifik melalui penamaan alias yang fleksibel."
        icon={Route}
      />

      <Callout type="info" title="Keuntungan">
        Karena alias mudah dikenali oleh tim atau Developer yang minim teknikal LLM, proses ganti-ganti engine dasar tidak perlu menyentuh satu baris pun pada Code Source kamu.
      </Callout>

      <DocSection id="tentang" title="Apa itu Model Alias?">
        <p>Alias adalah identifier custom (misal, <InlineCode>free/code</InlineCode>) di Token-in yang menunjuk ke satu atau lebih nama model nyata (misal, <InlineCode>qwen-2.5-72b-instruct</InlineCode> milik provider OpenRouter).</p>
      </DocSection>

      <DocSection id="default-alias" title="Default aliases">
        <p>Token-in merekomendasikan nomenklatur default berbasis task (Tugas yang diinginkan) daripada nama model spesifik agar pola kerjanya mudah dicerna:</p>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li><InlineCode>free/fast</InlineCode> - AI murah sangat instan untuk general prompt.</li>
          <li><InlineCode>free/smart</InlineCode> - AI penalaran kuat untuk konteks analisa teks berat.</li>
          <li><InlineCode>free/code</InlineCode> - AI dengan penguasaan Code Snippets dan Debugging unggul.</li>
          <li><InlineCode>free/vision</InlineCode> - Menerima OCR payload foto JPG/PNG.</li>
          <li><InlineCode>local/fast</InlineCode> - Menuju instansi local network (Ollama).</li>
        </ul>
      </DocSection>

      <DocSection id="mapping" title="Example mapping table">
        <div className="overflow-x-auto rounded-2xl border border-slate-200 mt-4 mb-6">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-slate-50 border-b border-slate-200/60 font-semibold text-[#0a1b33]">
              <tr>
                <th className="px-5 py-3">Alias</th>
                <th className="px-5 py-3">Use Case</th>
                <th className="px-5 py-3">Primary Provider</th>
                <th className="px-5 py-3">Fallback</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-5 py-3 font-mono">free/fast</td>
                <td className="px-5 py-3 text-slate-600">Chat ringan, ide cepat</td>
                <td className="px-5 py-3 text-slate-600">Groq (Llama-3-8b-8192)</td>
                <td className="px-5 py-3 text-slate-600">OpenRouter</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-mono">free/smart</td>
                <td className="px-5 py-3 text-slate-600">Reasoning sedang, planning</td>
                <td className="px-5 py-3 text-slate-600">Gemini (1.5 Pro)</td>
                <td className="px-5 py-3 text-slate-600">OpenRouter</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-mono">free/code</td>
                <td className="px-5 py-3 text-slate-600">Coding, refactor</td>
                <td className="px-5 py-3 text-slate-600">Qwen via OpenRouter</td>
                <td className="px-5 py-3 text-slate-600">DeepSeek</td>
              </tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="best-practices" title="Best practices">
        <ul className="list-disc pl-5 mt-2 space-y-2 text-slate-600">
          <li><strong>Use task-based aliases:</strong> Nama alias sebaiknya mewakili tugas apa yang dia kerjakan ketimbang mencontek "nama model LLM"-nya.</li>
          <li><strong>Avoid hardcoding:</strong> Terlalu banyak hardcode <InlineCode>gpt-4o-mini</InlineCode> di app mu sangat menghambat kecepatan iterasi testing model baru bulan depan.</li>
        </ul>
      </DocSection>
    </DocsShell>
  );
}

import { Plug } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { InlineCode } from "../../components/docs/Callout";

const toc = [
  { id: "apa-itu", title: "Apa itu Provider Connection?", level: 2 },
  { id: "didukung", title: "Supported providers", level: 2 },
  { id: "byok", title: "BYOK behavior", level: 2 },
  { id: "flow", title: "How request flows", level: 2 },
  { id: "limitations", title: "Provider-specific limitations", level: 2 },
  { id: "status", title: "Status Indikator", level: 2 },
  { id: "keamanan", title: "Keamanan Vault", level: 2 },
  { id: "troubeshooting", title: "Troubeshooting", level: 2 },
];

export function DocsProviderConnectionsPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Provider Connections"
        description="Integrasikan provider asli kesayanganmu dalam ekosistem tersentralisasi, dengan aman via BYOK."
        icon={Plug}
      />

      <DocSection id="apa-itu" title="Apa itu Provider Connection?">
        <p>
          Entitas koneksi antara akun kamu bersama Token-in menuju ke satu entitas layanan AI publik / lokal. Setiap Provider Connection membawa 1 API Token/Key aman, atau mengarah ke konfigurasi host instance endpoint lokal.
        </p>
      </DocSection>

      <DocSection id="didukung" title="Supported providers">
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li><strong>Groq</strong> (Very Fast Inferencing Llama / Mixtral)</li>
          <li><strong>Gemini</strong> (Google Multi Modal Native)</li>
          <li><strong>OpenRouter</strong> (Jembatan dari Anthropic / Meta / Cohere)</li>
          <li><strong>OpenAI</strong></li>
          <li><strong>Ollama</strong> (Local models)</li>
          <li><strong>Qwen/Kimi/DeepSeek</strong> (via native endpoint provider/router)</li>
        </ul>
      </DocSection>

      <DocSection id="byok" title="BYOK behavior">
        <p>Token-in tidak menagih biaya berdasar "Jumlah Character Provider Generate". Saldo / kuota di-deduct langsung pada provider asalnya sebagai bagian dari konsep "Bring Your Own Key".</p>
      </DocSection>

      <DocSection id="flow" title="How request flows through provider connection">
        <ol className="list-decimal pl-5 mt-2 space-y-2">
          <li>Token-in mencocokkan request model (ex: <InlineCode>free/code</InlineCode>) dari App kamu.</li>
          <li>Token-in gateway menerjemahkannya kepada primary provider berinisal Qwen yang tersembung.</li>
          <li>Penyambungan menggunakan key dari Vault via standar OAuth atau Headers masing-masing.</li>
          <li>Server Qwen merespons kembali ke Token-in.</li>
          <li>Gateway meneruskan payload secara kompatibel ke aplikasi kamu (format stream / JSON lengkap OpenAI Compatibility).</li>
        </ol>
      </DocSection>

      <DocSection id="status" title="Status Indikator Provider">
        <div className="overflow-x-auto rounded-2xl border border-slate-200 mt-4 mb-6">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-slate-50 border-b border-slate-200/60">
              <tr>
                <th className="px-5 py-3 font-semibold text-[#0a1b33]">Status</th>
                <th className="px-5 py-3 font-semibold text-[#0a1b33]">Arti</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-5 py-3"><span className="text-emerald-600 font-medium">Connected</span></td>
                <td className="px-5 py-3">API Key sinkron dan request berhasil dikirim ke server ujung sana.</td>
              </tr>
              <tr>
                <td className="px-5 py-3"><span className="text-slate-500 font-medium">Not connected</span></td>
                <td className="px-5 py-3">User belum mengkoneksikan atau menyediakan key.</td>
              </tr>
              <tr>
                <td className="px-5 py-3"><span className="text-red-600 font-medium">Invalid key</span></td>
                <td className="px-5 py-3">Server merespon 401 Unauthorized (mungkin key kadaluarsa).</td>
              </tr>
              <tr>
                <td className="px-5 py-3"><span className="text-amber-600 font-medium">Rate limited</span></td>
                <td className="px-5 py-3">Mendapat 429 berulang - Anda melebih quota penyedia layanan asli.</td>
              </tr>
              <tr>
                <td className="px-5 py-3"><span className="text-slate-400 font-medium">Disabled</span></td>
                <td className="px-5 py-3">Sengaja dimatikan aksesnya oleh sistem atau User melalui Token-in dasbor.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="keamanan" title="Security notes (Asumsi Sistem Asli)">
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li>Sistem mengenkripsi <em>at rest</em> seluruh file key dengan perisai standar simetris AES industri.</li>
          <li>Dashboard UI tak pernah lagi menampilkan utuh key itu kembali. (hanya "•••••xxxx").</li>
          <li>Mendukung pemusnahan kunci seketika melalui fitur delete.</li>
        </ul>
      </DocSection>

      <DocSection id="troubeshooting" title="Troubleshooting">
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li><strong>Invalid API key (401):</strong> Cek akun asli dan pastikan billing atau access scopes tercentang benar.</li>
          <li><strong>Provider returns 429:</strong> Topup provider lokal atau siapkan route fallback pada Aliases menu.</li>
        </ul>
      </DocSection>
    </DocsShell>
  );
}

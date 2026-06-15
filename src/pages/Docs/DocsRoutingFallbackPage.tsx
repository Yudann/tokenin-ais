import { GitBranch } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { Callout, InlineCode } from "../../components/docs/Callout";

const toc = [
  { id: "routing-basic", title: "Basic Routing", level: 2 },
  { id: "trigger-fallback", title: "Fallback triggers", level: 2 },
  { id: "fallback-behavior", title: "Fallback behavior", level: 2 },
  { id: "not-fallback", title: "When not to fallback", level: 2 },
  { id: "contoh-chain", title: "Example fallback chain", level: 2 },
];

export function DocsRoutingFallbackPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Routing & Fallback"
        description="Mekanisme otomatis untuk mencegah service interruption pada aplikasi berbasis AI-mu."
        icon={GitBranch}
      />

      <DocSection id="routing-basic" title="Basic routing">
        <p>Routing menentukan alur "Siapa melayani apa". Saat menerima parameter model pada request (ex: <InlineCode>free/smart</InlineCode>), engine router Token-in menjembataninya dengan resolusi map pertama pada primary connection mu (misal: diarahkan ke Gemini 1.5 Flash).</p>
      </DocSection>

      <DocSection id="trigger-fallback" title="Fallback triggers">
        <p>Atribut-atribut error yang memungkinkan Token-in membanting stir pindah provider tanpa henti ke end-user:</p>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li><strong>429 Rate limit:</strong> Token per menit penuh atau limit free quota tier provider mencapai batas.</li>
          <li><strong>5xx Provider error:</strong> Internal Server Error murni pada infrastruktur provider.</li>
          <li><strong>Timeout:</strong> Endpoint LLM berhenti merespons (misal terhenti di 30 detik pada set proxy target).</li>
          <li><strong>Model unavailable:</strong> Provider menghapus (deprecate) model lawas tersebut dari networknya.</li>
        </ul>
      </DocSection>

      <DocSection id="fallback-behavior" title="Fallback behavior (Proses)">
        <ol className="list-decimal pl-5 mt-2 space-y-2">
          <li><strong>Try next:</strong> Token-in mencari list aturan Fallback #1 pada dashboard project mu (misal mencoba API OpenRouter).</li>
          <li><strong>Log error asli:</strong> Kesalahan pertama dari server primary (e.g. 429) terekam di sistem Log kamu.</li>
          <li><strong>Return final response:</strong> End user menerima stream hasil dari backup provider (seamless / UI seakan-akan tidak tahu bila di balik layar terjadi down error).</li>
        </ol>
      </DocSection>

      <DocSection id="not-fallback" title="When not to fallback">
        <Callout type="warning" title="Anti-pattern Fallback">
          Jangan fallback jika errornya adalah Safety Violation. (Misal di-block karena filter NSFW/Bahaya). Melakukan fallback beruntun demi membobol safety filter akan membuat API Keys mu dibanned oleh multiple provider serentak.
        </Callout>
        <p className="mt-4 text-slate-600">
          Kasus lainnya yang dilarang fallback adalah "Invalid API key" (karena key mu salah konfig) atau "Payload format salah".
        </p>
      </DocSection>

      <DocSection id="contoh-chain" title="Example fallback chain">
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li><InlineCode>free/fast</InlineCode> : Groq → OpenRouter → Gemini</li>
          <li><InlineCode>free/code</InlineCode> : Qwen → DeepSeek → OpenRouter</li>
          <li><InlineCode>local/fast</InlineCode> : Ollama → Cloud Fallback (Optional)</li>
        </ul>
      </DocSection>
    </DocsShell>
  );
}

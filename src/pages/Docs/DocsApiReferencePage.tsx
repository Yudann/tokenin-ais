import { FileText } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { EndpointCard } from "../../components/docs/EndpointCard";
import { Callout, InlineCode } from "../../components/docs/Callout";

const toc = [
  { id: "base-url", title: "Base URL", level: 2 },
  { id: "authentication", title: "Authentication", level: 2 },
  { id: "endpoints", title: "Supported endpoints", level: 2 },
  { id: "lifecycle", title: "Request lifecycle", level: 2 },
  { id: "openai", title: "OpenAI compatibility note", level: 2 },
];

export function DocsApiReferencePage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="API Reference"
        description="Detail spesifikasi standar komunikasi protokol untuk membangun konektor gateway di sisi aplikasi server-mu."
        icon={FileText}
      />

      <DocSection id="base-url" title="Base URL">
        <p>Setiap base akses gateway Token-in (termasuk pada config SDK library) diarahkan ke URL ini:</p>
        <div className="mt-2 bg-slate-100 border border-slate-200 text-[#0a152d] font-mono text-[14px] px-4 py-3 rounded-xl font-medium shadow-sm w-fit">
          https://api.token-in.dev/v1
        </div>
      </DocSection>

      <DocSection id="authentication" title="Authentication">
        <p>Gunakan tipe <InlineCode>Bearer</InlineCode> rahasia yang digenerate oleh page project keys (berprefix <InlineCode>tin_live_</InlineCode> atau <InlineCode>tin_test_</InlineCode>).</p>
        <div className="bg-[#0a152d] rounded-2xl p-5 mt-4 text-emerald-400 font-mono text-[13px] shadow-lg">
          Authorization: Bearer tin_live_xxxxxxxxx
        </div>
      </DocSection>

      <DocSection id="endpoints" title="Supported endpoints">
        <EndpointCard
          method="GET"
          path="/v1/models"
          description="Mengambil daftar Alias aktif pada project yang dikunci token tersebut, lengkap dengan label metadata kapabilitas model ujung-nya."
          authRequired={true}
        />
        <EndpointCard
          method="POST"
          path="/v1/chat/completions"
          description="Endpoint inti pengolahan prompt dan parameter instruksi language model ke provider aslinya."
          authRequired={true}
        />
        <EndpointCard
          method="GET"
          path="/v1/providers"
          description="(Soon) Melihat status provider connection mu via CLI / programmatically (Apakah offline/limit)."
          authRequired={true}
        />
      </DocSection>

      <DocSection id="lifecycle" title="Request lifecycle">
        <p>Rantai kronologis 1 request HTTP menuju layanan kami dan kembali ke handphone end-usermu:</p>
        <ol className="list-decimal pl-5 mt-2 space-y-2 text-slate-600">
          <li><strong>Authenticate Gateway Key:</strong> Cek server rahasia.</li>
          <li><strong>Resolve Project:</strong> Mencari ruang lingkup konfig workspace mana.</li>
          <li><strong>Resolve Alias:</strong> Menyamakan identifier teks alias ("free/fast" berarti Groq).</li>
          <li><strong>Select Provider & Key:</strong> Me-retrieve Provider Key milik mu ke Memori ram.</li>
          <li><strong>Call Provider:</strong> Melontarkan HTTP request eksternal ke cloud origin (Groq).</li>
          <li><strong>Normalize Response:</strong> Membentuk JSON agar berstruktur sama (walau model asalnya beragam output).</li>
          <li><strong>Write log:</strong> Menulis stat telemetry analitik (Waktu proses dll).</li>
          <li><strong>Return Response:</strong> Memberi status 200 kepada app kamu.</li>
        </ol>
      </DocSection>

      <DocSection id="openai" title="OpenAI compatibility note">
        <Callout type="info" title="Hampir Kompatibel 100%">
          Token-in didesain agar mudah diintegrasikan layaknya merubah baseURL SDK OpenAI Node dan Python. Namun, perilaku provider yang di-tunnel di luar kendali Token-in (seperi kapabilitas tools calling, max context parameter, dsb) akan bervariasi bergantung pada spesifikasi mesin ujung provider tersebut alias bukan OpenAI murni.
        </Callout>
      </DocSection>
    </DocsShell>
  );
}

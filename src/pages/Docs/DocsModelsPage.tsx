import { Cpu } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { EndpointCard } from "../../components/docs/EndpointCard";
import { InlineCode } from "../../components/docs/Callout";

const toc = [
  { id: "perbedaan", title: "Difference between provider model and alias", level: 2 },
  { id: "list-models", title: "How to list models", level: 2 },
  { id: "categories", title: "Model categories", level: 2 },
  { id: "disappear", title: "Why models may disappear", level: 2 },
  { id: "best-practice", title: "Best practice", level: 2 },
];

export function DocsModelsPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Models"
        description="Dokumentasi identifikasi ragam alias dan spesifikasi target model AI dalam parameter request Anda."
        icon={Cpu}
      />

      <DocSection id="perbedaan" title="Difference between provider model and model alias">
        <p>Di ekosistem ini, ada kembar beda makna yaitu "Provider Model Target" (<InlineCode>gemini-1.5-pro</InlineCode>) versus "Model Alias" (<InlineCode>free/smart</InlineCode>). Sebagai pengguna Gateway, parameter body JSON anda WAJIB menyuapkan <strong>Model Alias</strong> yang anda setup pada Project, bukan identitas Model Target orisinal milik Google.</p>
      </DocSection>

      <DocSection id="list-models" title="How to list models">
        <EndpointCard
          method="GET"
          path="/v1/models"
          description="Melist seluruh nama Model Alias aktif milik Project."
          authRequired={true}
        />
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 shadow-sm mt-4 text-[13px] font-mono whitespace-pre-wrap text-[#0a152d]">
          {`{
  "data": [
    {
      "id": "free/fast",
      "provider": "groq",
      "modality": ["text"],
      "context_window": 8192,
      "supports_streaming": true
    }
  ]
}`}
        </div>
      </DocSection>

      <DocSection id="categories" title="Model categories">
        <p>Konvensi terbaik dalam meracik Alias adalah memakai peruntukan domain kategori:</p>
        <ul className="list-disc pl-5 mt-2 space-y-2 text-slate-600">
          <li><strong>fast :</strong> (Groq/Llama Kecil) Meringkas string chat realtime.</li>
          <li><strong>smart :</strong> (Gemini Pro/Claude Cerdas) Matematika dan Data parsing tingkat tinggi.</li>
          <li><strong>code :</strong> (Qwen Code/DeepSeek) Menghasilkan blok-blok pemrograman kompleks.</li>
          <li><strong>vision :</strong> Gambar masukan ke bahasa (Image to text deskripsi).</li>
          <li><strong>local :</strong> Ollama pada komputer Host Dev.</li>
        </ul>
      </DocSection>

      <DocSection id="disappear" title="Why models may disappear?">
        <p>Kadang endpoint anda mendapat error 404 Model Not Avaliable aslinya, hal ini bisa murni karena:</p>
        <ul className="list-disc pl-5 mt-2 space-y-2 text-slate-600">
          <li><strong>Provider Deprecated:</strong> Tiba-tiba penyedia asli OpenRouter menghapus layanan versi v1 dan menggantinya dengan v2.</li>
          <li><strong>Account not eligible:</strong> Key yang dicolokkan ke provider ternyata akun tier-0 (Gratisan belom diverifikasi) dan Provider mematikan akses model 'Pro' bagi akun jenis ini.</li>
          <li><strong>Region Block:</strong> Seperti IP API tidak didukung provider x wilayahnya.</li>
        </ul>
      </DocSection>

      <DocSection id="best-practice" title="Best practice">
        <p className="border-l-4 border-blue-500 pl-4 text-slate-600 text-[14px]">
          Selalu gunakan <InlineCode>alias</InlineCode> pada source code React anda. Jika model andalan DeepSeek hilang di-deprecate, anda HANYA PERLU membuka dashboard Token-in, edit alias <code>free/code</code> menuju model Provider lain dalam sedetik demi mengembalikan aplikasi Live Anda ke state beroperasi prima.
        </p>
      </DocSection>
    </DocsShell>
  );
}

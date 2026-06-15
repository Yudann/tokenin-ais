import { BarChart3 } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";

const toc = [
  { id: "tentang", title: "Mengenal Logs", level: 2 },
  { id: "direkam", title: "What Token-in logs", level: 2 },
  { id: "tidak-direkam", title: "Yang tidak di-log", level: 2 },
  { id: "retensi", title: "Log retention", level: 2 },
];

export function DocsUsageLogsPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Logs & Usage"
        description="Rekam jejak komprehensif performa per-model, latensi eksekusi, serta error log monitoring."
        icon={BarChart3}
      />

      <DocSection id="tentang" title="Mengenal Logs">
        <p>Setiap eksekusi chat completion API dialiri melalui jaringan logging metadata Token-in untuk memudahkan proses observabilitas Anda.</p>
      </DocSection>

      <DocSection id="direkam" title="What Token-in logs">
        <div className="bg-[#0a152d] overflow-hidden rounded-[24px] border border-slate-700 shadow-lg my-6">
          <div className="overflow-x-auto p-5 text-[13px] text-emerald-400 font-mono scrollbar-hide">
<pre className="m-0 leading-relaxed">
{`+----------------+--------------------------+
| Atribut        | Nilai                    |
+----------------+--------------------------+
| Timestamp      | 2026-05-15 14:02:00 UTC  |
| Model Alias    | free/code                |
| Real Provider  | Qwen (OpenRouter)        |
| Latency        | 2.45 detik               |
| Status         | 200 OK                   |
| Error Code     | -                        |
+----------------+--------------------------+`}
</pre>
          </div>
        </div>
        <ul className="list-disc pl-5 mt-2 space-y-2 text-slate-600">
          <li><strong>Timestamp:</strong> Waktu absolut terjadinya kontak ke server.</li>
          <li><strong>Alias:</strong> Identitas mask/alias konfigurasi Anda (misal "free/smart").</li>
          <li><strong>Selected Provider:</strong> Identitas engine mesin orisinal yang sukses memproses payload request. Bila Fallback aktif, maka rekam ini akan melampirkan label "(Fallback → Gemini)".</li>
          <li><strong>Status / Latency / Tokens:</strong> Penentu parameter performance.</li>
        </ul>
      </DocSection>

      <DocSection id="tidak-direkam" title="Yang tidak di-log (Privacy By Default)">
        <ul className="list-disc pl-5 mt-2 space-y-2 text-slate-600">
          <li><strong>Full API key target:</strong> Informasi enkripsi tidak bocor ke antarmuka.</li>
          <li><strong>Sensitive Payload (By default):</strong> Token-in <em>TIDAK</em> menyimpan string utuh promt obrolan user atau file lampiran sensitif milik end-user layaknya produk SaaS umum. Logs murni metadata networking performa engine.</li>
        </ul>
      </DocSection>

      <DocSection id="retensi" title="Log retention by plan">
        <p>Batas waktu tersimpannya riwayat historis:</p>
        <ul className="list-disc pl-5 mt-2 space-y-2 text-slate-600">
          <li><strong>Free:</strong> Hanya riwayat 100 terakhir (Last Hundred). Memadai buat testing development harian lokal.</li>
          <li><strong>Pro:</strong> 30 Days (Akan tertampis tiap genap bulannya).</li>
          <li><strong>Studio:</strong> 90 Days.</li>
        </ul>
      </DocSection>

    </DocsShell>
  );
}

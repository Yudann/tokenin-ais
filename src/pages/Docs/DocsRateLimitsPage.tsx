import { Activity } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { DocsCodeBlock } from "../../components/docs/DocsCodeBlock";

const toc = [
  { id: "apa-itu", title: "Apa itu rate limit?", level: 2 },
  { id: "common-terms", title: "Common terms", level: 2 },
  { id: "normalized-error", title: "Normalized error", level: 2 },
  { id: "headers", title: "Rate limit headers", level: 2 },
  { id: "handling-429", title: "Handling 429", level: 2 },
  { id: "best-practices", title: "Best practices", level: 2 },
];

export function DocsRateLimitsPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Rate Limits"
        description="Pahami detail teknis seputar pembatasan kecepatan pemanggilan fungsi provider via Token-in API."
        icon={Activity}
      />

      <DocSection id="apa-itu" title="Apa itu rate limit?">
        <p>Rate limit adalah fungsi kontrol yang digunakan baik oleh platform kami maupun AI Provider (secara inheren) untuk memperketat kepadatan lalulintas jaringan di rentang waktu sempit. Limit menjaga server tidak crash dan mencegah abuse token.</p>
      </DocSection>

      <DocSection id="common-terms" title="Common terms">
        <div className="overflow-x-auto rounded-2xl border border-slate-200 mt-4 mb-6">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-slate-50 border-b border-slate-200/60 font-semibold text-[#0a1b33]">
              <tr>
                <th className="px-5 py-3">Singkatan</th>
                <th className="px-5 py-3">Kepanjangan</th>
                <th className="px-5 py-3">Deskripsi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-5 py-3 font-medium">RPM</td>
                <td className="px-5 py-3 text-slate-600">Requests per minute</td>
                <td className="px-5 py-3 text-slate-600">Jumlah permintaan (hit endpoint) dalam semenit.</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-medium">RPD</td>
                <td className="px-5 py-3 text-slate-600">Requests per day</td>
                <td className="px-5 py-3 text-slate-600">Limit kuantitas query per harinya (biasanya pada tier gratis tinggi).</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-medium">TPM</td>
                <td className="px-5 py-3 text-slate-600">Tokens per minute</td>
                <td className="px-5 py-3 text-slate-600">Limit tebal jumlah huruf yang terproses. 1 request text sangat panjang bisa membunuh saldo TPM langsung.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="normalized-error" title="Token-in normalized rate limit error">
        <p>Berbeda-beda format 429 dari puluhan AI, Token-in me-"normalisasi"-nya menjadi JSON tunggal yang friendly ini:</p>
        <DocsCodeBlock 
          language="json"
          code={`{
  "error": {
    "code": "rate_limit_exceeded",
    "message": "Provider limit tercapai. Coba lagi nanti atau aktifkan fallback provider.",
    "provider": "groq",
    "retry_after": 42
  }
}`}
        />
      </DocSection>

      <DocSection id="headers" title="Rate limit headers (Upcoming)">
        <p>Pada versi yang lebih stabil kelak, gateway kami akan meneruskan header <code>Retry-After</code> bawaan infrastruktur aslinya ke backend kamu:</p>
        <DocsCodeBlock 
          language="http"
          copyable={false}
          code={`x-tokenin-limit-requests: 1000
x-tokenin-remaining-requests: 982
x-tokenin-reset-requests: 60
retry-after: 42`}
        />
      </DocSection>

      <DocSection id="handling-429" title="Handling 429 secara kode">
        <p>Mekanisme penahanan <em>delay & retry block</em> sederhana di typescript:</p>
        <DocsCodeBlock 
          language="typescript"
          code={`async function requestWithRetry(fn: () => Promise<Response>) {
  try {
    return await fn();
  } catch (error: any) {
    if (error?.status === 429) {
      // Tunggu 1,5 detik sebelum ngotot lagi
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return fn();
    }
    throw error;
  }
}`}
        />
      </DocSection>

      <DocSection id="best-practices" title="Best practices">
        <ul className="list-disc pl-5 mt-2 space-y-2 text-slate-600">
          <li><strong>Use exponential backoff:</strong> Jangan konstan delay 1 detik, naikkan bertahap `1s → 2s → 4s` untuk meringankan overload.</li>
          <li><strong>Avoid infinite retry:</strong> Buat batas maksimal retry 3 kali.</li>
          <li><strong>Use fallback logic Token-in:</strong> Otomatisasi pendelegasian limit pindah API ke engine OpenRouter jika server 1 mogok.</li>
          <li><strong>Split / Summarize History:</strong> Potong payload pesan chat yang sudah usang agar tidak melahap batas TPM (Token/menit).</li>
        </ul>
      </DocSection>

    </DocsShell>
  );
}

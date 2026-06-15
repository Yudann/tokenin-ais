import { CircleAlert } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { Callout } from "../../components/docs/Callout";

const toc = [
  { id: "format", title: "Error response format", level: 2 },
  { id: "common-codes", title: "Common status codes", level: 2 },
  { id: "debugging", title: "How to debug", level: 2 },
];

export function DocsErrorHandlingPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Error Handling"
        description="Pelajari standarisasi format status kode gateway demi pemecahan masalah interaksi."
        icon={CircleAlert}
      />

      <DocSection id="format" title="Error response format">
        <p>Token-in mengembalikan format ini tiap timbul exception. Kami menempelkan field "provider" di dalam error JSON supaya developer tahu dari sisi sistem siapa down terjadi.</p>
        <div className="overflow-hidden rounded-2xl bg-[#0a152d] mt-4 mb-6 shadow-lg border border-slate-700">
             <div className="overflow-x-auto p-5 text-[13px] leading-relaxed text-slate-300 font-mono scrollbar-hide">
<pre><code>{`{
  "error": {
    "message": "Gateway authentication failed",
    "type": "invalid_gateway_key",
    "provider": "token-in"
  }
}`}</code></pre>
             </div>
          </div>
      </DocSection>

      <DocSection id="common-codes" title="Common status codes">
        <div className="overflow-x-auto rounded-2xl border border-slate-200 mt-4 mb-6">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-slate-50 border-b border-slate-200/60 font-semibold text-[#0a1b33]">
              <tr>
                <th className="px-5 py-3">Code / Type</th>
                <th className="px-5 py-3">Meaning</th>
                <th className="px-5 py-3">Fix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-5 py-3 font-mono text-red-600">401 invalid_gateway_key</td>
                <td className="px-5 py-3 text-slate-600">Kunci Token-in mu salah / dicabut</td>
                <td className="px-5 py-3 text-slate-600">Cek dashboard project Tokens menu</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-mono text-amber-600">404 model_alias_not_found</td>
                <td className="px-5 py-3 text-slate-600">Memanggil alias yang belom dibuat e.g free/xxx</td>
                <td className="px-5 py-3 text-slate-600">Daftarkan mapping pada panel Model Aliases</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-mono text-slate-600">429 rate_limit_exceeded</td>
                <td className="px-5 py-3 text-slate-600">Penyedia Limit RPM / TPM mentok</td>
                <td className="px-5 py-3 text-slate-600">Mundurkan load pemakaian, pasang Fallback alternatif</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-mono text-slate-600">502 provider_error</td>
                <td className="px-5 py-3 text-slate-600">Service asli model tersebut sedang Offline error dari pusat</td>
                <td className="px-5 py-3 text-slate-600">Siklus masalah bukan di kode kamu; pasang fallback</td>
              </tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="debugging" title="How to debug (Pertolongan Pertama)">
        <ul className="list-disc pl-5 mt-2 space-y-2 text-slate-600">
          <li><strong>Check Gateway key:</strong> Apakah nama environment <code>TOKEN_IN_API_KEY</code> salah ketik?</li>
          <li><strong>Check Project Status:</strong> Apakah project sengaja anda Disabled kemarin?</li>
          <li><strong>Check Provider Connection:</strong> Buka dasbor, apakah logo centang ijo Groq / provider lainnya menjadi tanda merah "Kunci Asli Tidak Valid"?</li>
          <li><strong>Check Logs:</strong> Di Token-in Logs akan terpampang sangat detail latensi per fase. Titik terputusnya interaksi sangat mudah dilacak disana.</li>
        </ul>
      </DocSection>

    </DocsShell>
  );
}

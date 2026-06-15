import { Gauge } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { Callout } from "../../components/docs/Callout";

const toc = [
  { id: "tiga-jenis-limit", title: "Tiga jenis limit", level: 2 },
  { id: "token-in-platform-limit", title: "Token-in platform limit", level: 2 },
  { id: "provider-level-limit", title: "Provider-level limit", level: 2 },
  { id: "tercapai", title: "What happens when limit is reached?", level: 2 },
  { id: "strategy", title: "Recommended strategy", level: 2 },
  { id: "contoh", title: "Example limit scenario", level: 2 },
];

export function DocsLimitsPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Limits"
        description="Pelajari perbedaan limit Token-in, limit project, dan limit provider supaya aplikasi kamu tidak gampang error saat traffic naik."
        icon={Gauge}
      />

      <Callout type="warning" title="Peringatan Limit">
        Token-in Pro tidak menaikkan limit Groq/Gemini/OpenRouter kamu. Pro hanya membuka fitur Token-in seperti logs lebih panjang, fallback chain, custom alias, dan workspace.
      </Callout>

      <DocSection id="tiga-jenis-limit" title="Tiga jenis limit">
        <ol className="list-decimal pl-5 mt-2 space-y-2">
          <li><strong>Token-in platform limit:</strong> Kuota dari pemakaian dashboard dan fasilitas routing Gateway.</li>
          <li><strong>Project-level limit:</strong> Sekatan kuota buatan user antar Project yang berbagi gateway limit.</li>
          <li><strong>Provider-level limit:</strong> Sekatan kuota dari layanan orisinil yang tersambung di konfigurasi (misal: Groq Tier 1 Limit).</li>
        </ol>
      </DocSection>

      <DocSection id="token-in-platform-limit" title="Token-in platform limit">
        <p>Berdasarkan tier Token-in kamu (Free, Pro, Studio). Contoh limit pada fitur platform:</p>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 mt-4 mb-6">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-slate-50 border-b border-slate-200/60 font-semibold text-[#0a1b33]">
              <tr>
                <th className="px-5 py-3">Fitur</th>
                <th className="px-5 py-3 text-center">Free</th>
                <th className="px-5 py-3 text-center">Pro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-5 py-3 font-medium">Projects</td>
                <td className="px-5 py-3 text-center text-slate-600">3</td>
                <td className="px-5 py-3 text-center text-emerald-600 font-medium">Unlimited</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-medium">Log Retention</td>
                <td className="px-5 py-3 text-center text-slate-600">100 (terakhir)</td>
                <td className="px-5 py-3 text-center text-emerald-600 font-medium">30 Days</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-medium">Fallback Rules</td>
                <td className="px-5 py-3 text-center text-slate-600">Dasar (1 Step)</td>
                <td className="px-5 py-3 text-center text-emerald-600 font-medium">Advanced Chain</td>
              </tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="provider-level-limit" title="Provider-level limit">
        <p>Limit murni dari token atau request frekuensi API pihak ke-3:</p>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li><strong>Requests / Menit (RPM):</strong> Maksimal call per minute per ip atau token.</li>
          <li><strong>Tokens / Menit (TPM):</strong> Maksimal jumlah output+input token (contoh: Anthropic membatasi Output token harian sangat ketat untuk free users).</li>
          <li>Token-in sama sekali tidak menambah / memperketat batasan ini.</li>
        </ul>
      </DocSection>

      <DocSection id="tercapai" title="What happens when limit is reached?">
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li>Token-in merekam error ini dalam menu Logger dengan label jelas 429 Limit.</li>
          <li>Token-in menyusun format 429 standar Normalized Limit JSON balasan padamu.</li>
          <li>Bila Fallback dikonfigurasikan: Token-in merutekan pada alternatif provider dan memberikan Log tambahan "Failover Triggered".</li>
          <li>Bila tanpa Fallback: aplikasi klien mu secara utuh mendapatkan lemparan error untuk dirender di UI.</li>
        </ul>
      </DocSection>

      <DocSection id="strategy" title="Recommended strategy">
        <ul className="list-disc pl-5 mt-2 space-y-2 text-slate-600">
          <li><strong>Gunakan fallback chain:</strong> Selalu lindungi service dari Downtime limit dengan alternatif fallback model sekelas (contoh kelas model 'Fast': Llama-8b fallback ke Flash 1.5).</li>
          <li><strong>Use smaller models:</strong> Routing tugas sederhana klasifikasi JSON parser semata-mata pada model terkecil (agar murah dan limit RPM tinggi).</li>
          <li><strong>Monitor logs:</strong> Analisa pola traffic bulananmu di Token-in Logs.</li>
        </ul>
      </DocSection>

      <DocSection id="contoh" title="Example limit scenario">
        <p className="border-l-4 border-blue-500 pl-4 text-slate-600 text-[14px]">
          Seorang developer memakai <code>free/fast</code> yang secara default me-route ke Groq API.
          Saat masa deployment testing, sistem lancar. Besoknya, aplikasinya direview Tech Influencer dan traffic melonjak (menurut logs 15.00 WIB). Provider mengembalikan error 429 karena Groq free API melebihi RPM (Request Per Minute).<br/><br/>
          Token-in mendeteksi error ini secara otomatis lalu mengeksekusi routing fallback cadangan ke OpenRouter. Alhasil, pengguna end-user di sisi aplikasi sang Developer tidak merasakan putusnya AI response walau Provider Utama terhenti.
        </p>
      </DocSection>
    </DocsShell>
  );
}

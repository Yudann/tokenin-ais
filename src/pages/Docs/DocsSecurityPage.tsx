import { ShieldCheck } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { Callout } from "../../components/docs/Callout";

const toc = [
  { id: "prinsip", title: "Security principles", level: 2 },
  { id: "byok", title: "BYOK security", level: 2 },
  { id: "storage", title: "API key storage", level: 2 },
  { id: "redaction", title: "Secret redaction", level: 2 },
  { id: "checklist", title: "Security checklist", level: 2 },
];

export function DocsSecurityPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Security"
        description="Praktek memproteksi credential dan model di skala produksi via desain keamanan Token-in."
        icon={ShieldCheck}
      />

      <Callout type="danger" title="Client vs Server">
        Dilarang keras memakai Token-in gateway key / meletakkannya di dalam client React / Next.js Browser Component maupun variabel publik (.env file berekstensi NEXT_PUBLIC_ dsb). Sembunyikan semua interaksi melalui Server Route (misalnya /api/chat).
      </Callout>

      <DocSection id="prinsip" title="Security principles">
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li>API keys dari sistem manapun adalah secrets murni (bukan sandi umum).</li>
          <li>Never expose Gateway Key ke aplikasi browser / android front client secara native.</li>
          <li>Logs Token-in bersifat redaction-friendly (berusaha tidak mencatat keys mentah).</li>
          <li>Kunci milik mu / provider keys selalu milikmu dan kendali pelumpuhan seratus persen ada padamu.</li>
        </ul>
      </DocSection>

      <DocSection id="byok" title="BYOK security">
        <p>Token-in mempopulerkan desikripsi arsitektur "Bring Your Own Key". Ini artinya: Token-in tidak akan memonopoli kontrol penaganan tagihan Cloud billing model (LLM). Eksekusi API Groq / OpenAI-mu berada di level kuota token asli provider mu sendiri, Token-in sekedar pengatur lalu lintas efisiensi.</p>
      </DocSection>

      <DocSection id="storage" title="API key storage (Server Database Asli)">
        <p>Di implementasi backend produksi, Token-in meyakinkan para developer akan keamanan keys melalui:</p>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li><strong>Database Enkripsi At Rest.</strong></li>
          <li><strong>Masking Value:</strong> Provider Key mu setelah disimpan hanya berujung menjadi format bintang (****xx) pada dasbor layar.</li>
          <li><strong>One-Way Access:</strong> Fungsi baca ditujukan mutlak pada logic injeksi network saat eksekusi model saja.</li>
        </ul>
      </DocSection>

      <DocSection id="redaction" title="Secret redaction">
        <p>Apakah Gateway Key Token-in ku terekam utuh pada panel Log Analitis Token-in? Tidak.<br/>Token-in me-redact (sensor otomatis) pola karakter rahasia API key sehingga riwayat operasional tetap terlihat steril dari kebocoran key.</p>
      </DocSection>

      <DocSection id="checklist" title="Security checklist">
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm mt-4">
          <ul className="space-y-4 text-[14px]">
            <li className="flex gap-3">
              <span className="text-slate-400 mt-0.5">☐</span>
              <span>Gateway Key Token-in saya simpan dan eksekusi pada jalur Server Side.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-slate-400 mt-0.5">☐</span>
              <span>Provider Key diinput di dasbor menggunakan Keys baru yang bukan akses super-admin / billing mutation jika dimungkinkan.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-slate-400 mt-0.5">☐</span>
              <span>Kunci lama yang pernah terekspos screenshot telah saya lakukan Revoke / Roll-old Token.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-slate-400 mt-0.5">☐</span>
              <span>Saya memisahkan Gateway Project staging dan live dengan Keys yang berbeda.</span>
            </li>
          </ul>
        </div>
      </DocSection>
    </DocsShell>
  );
}

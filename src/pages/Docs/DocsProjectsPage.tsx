import { Boxes } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";

const toc = [
  { id: "apa-itu-project", title: "Apa itu Project?", level: 2 },
  { id: "kapan-membuat", title: "Kapan perlu membuat project baru?", level: 2 },
  { id: "contoh", title: "Contoh project", level: 2 },
  { id: "konfigurasi", title: "Project-level configuration", level: 2 },
  { id: "best-practices", title: "Best Practices", level: 2 },
];

export function DocsProjectsPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Projects"
        description="Isolasi aplikasi yang berbeda dengan membagi konfigurasi menggunakan project terpisah."
        icon={Boxes}
      />

      <DocSection id="apa-itu-project" title="Apa itu Project?">
        <p>
          Project adalah namespace tunggal yang menampung Gateway Keys, konfigurasi Model Alias, dan catatan Logs. Sama seperti di Vercel atau Firebase, setiap aplikasi logic yang terpisah sebaiknya mendapatkan wadah "Project" masing-masing.
        </p>
      </DocSection>

      <DocSection id="kapan-membuat" title="Kapan perlu membuat project baru?">
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li>Aplikasi baru sedang dikembangkan dari nol.</li>
          <li>Kamu butuh API key gateway terpisah untuk staging / dev dan production.</li>
          <li>Ingin mengisolasi quota limit provider antara dua produk yang terpisah (produk 1 ke akun Groq A, produk 2 ke akun Groq B).</li>
        </ul>
      </DocSection>

      <DocSection id="contoh" title="Contoh project">
        <p>Nama project bisa dibuat sesuai realita aplikasi kamu, contohnya:</p>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li><strong>Webuildy AI:</strong> Project untuk menangani interaksi utama end-user.</li>
          <li><strong>Portfolio Chatbot:</strong> Bot pada website pribadi.</li>
          <li><strong>Client Support Bot:</strong> Bot khusus penawaran klien tertentu.</li>
          <li><strong>Internal Admin Tool:</strong> Bot untuk staf mengolah data teks internal.</li>
        </ul>
      </DocSection>

      <DocSection id="konfigurasi" title="Project-level configuration">
        <p>Setiap entitas ini di-scoped hanya pada Project tersebut. Tidak akan tercampur ke Project lainnya:</p>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li><strong>Gateway API Keys</strong></li>
          <li><strong>Connected Providers</strong></li>
          <li><strong>Model Aliases</strong></li>
          <li><strong>Logs & Analytics</strong></li>
          <li><strong>Fallback rules</strong></li>
        </ul>
        
        <div className="mt-8 mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm p-6 text-center">
          <p className="text-slate-500 text-sm">💡 <strong>MOCK UI: Project Settings Dashboard Card</strong></p>
          <div className="mx-auto mt-4 max-w-sm rounded-[20px] bg-[#f9fafb] p-6 border border-slate-200 text-left">
            <h4 className="font-semibold text-[#0a1b33]">Webuildy AI - Prod</h4>
            <div className="mt-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Gateway Keys</span>
                <span className="font-medium">1 Active</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Providers</span>
                <span className="font-medium">3 Connected</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Aliases</span>
                <span className="font-medium">4 Configured</span>
              </div>
            </div>
            <button className="mt-6 w-full rounded-xl bg-white border border-slate-200 py-2.5 text-sm font-semibold shadow-sm transition hover:bg-slate-50">Manage Project</button>
          </div>
        </div>
      </DocSection>

      <DocSection id="best-practices" title="Best practices">
        <ul className="list-disc pl-5 mt-2 space-y-2 text-slate-600">
          <li><strong>Separate dev/staging/production:</strong> Ini wajib. Jangan pasang satu kunci untuk segalanya.</li>
          <li><strong>Rotate API keys per project:</strong> Rutin mengganti Gateway key untuk keamanan.</li>
          <li><strong>Monitor logs:</strong> Pisahkan log Dev dari Prod agar kamu tidak kewalahan saat debugging latency tinggi.</li>
          <li><strong>Avoid sharing gateway key across client projects:</strong> Bila API gateway limit di-block, klien spesifik tidak akan merugikan yang lain asalkan menggunakan project terpisah.</li>
        </ul>
      </DocSection>

    </DocsShell>
  );
}

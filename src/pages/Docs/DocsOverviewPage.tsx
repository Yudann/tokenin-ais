import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { Callout } from "../../components/docs/Callout";
import { cn } from "../../lib/utils";

const toc = [
  { id: "apas-itu-token-in", title: "Apa itu Token-in?", level: 2 },
  { id: "cara-kerja", title: "Cara kerja singkat", level: 2 },
  { id: "mulai-dari-mana", title: "Mulai dari mana?", level: 2 },
  { id: "core-features", title: "Core features", level: 2 },
];

export function DocsOverviewPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Dokumentasi Token-in"
        description="Pelajari cara membuat project, generate gateway key, connect provider, memakai model alias, membaca logs, dan menangani limit provider dari satu dokumentasi."
        icon={BookOpen}
      />

      <DocSection id="apas-itu-token-in" title="Apa itu Token-in?">
        <p>
          Token-in adalah console dan gateway untuk menyederhanakan penggunaan banyak provider AI. Developer cukup memakai satu <strong>gateway key</strong> dari Token-in, lalu Token-in meneruskan request ke provider yang sudah dihubungkan oleh user.
        </p>
        <p>
          <strong>Penting untuk dicatat:</strong>
        </p>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li>Token-in <strong>bukan penyedia token unlimited</strong>.</li>
          <li>Token-in menggunakan sistem <strong>BYOK (Bring Your Own Key)</strong>.</li>
        </ul>
        <p className="mt-4">
          Token-in sangat cocok untuk developer Indonesia, mahasiswa, indie hacker, frontend developer, dan builder SaaS kecil yang ingin memantau dan mengelola banyak API provider AI dari satu tempat tanpa harus menulis ulang logic routing setiap kali mencoba model baru.
        </p>
      </DocSection>

      <DocSection id="cara-kerja" title="Cara kerja singkat">
        <div className="bg-slate-100 p-6 rounded-2xl border border-slate-200 text-center font-mono text-[13px] text-slate-700 my-6 shadow-inner">
          App kamu → Token-in Gateway → Provider Key milikmu → AI Provider → Response
        </div>
        <ul className="list-disc pl-5 space-y-2 mt-4">
          <li><strong>App kamu:</strong> Aplikasi Next.js, Node.js, atau server backend apa pun.</li>
          <li><strong>Token-in Gateway:</strong> Endpoint unified untuk memproses request kamu.</li>
          <li><strong>Provider Key:</strong> API key dari provider AI yang sudah kamu hubungkan di Token-in.</li>
          <li><strong>AI Provider:</strong> Layanan aslinya (Groq, Gemini, OpenRouter, Ollama, dll).</li>
        </ul>
      </DocSection>

      <DocSection id="mulai-dari-mana" title="Mulai dari mana?">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
          <Link to="/docs/quickstart/nextjs" className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all hover:border-slate-300">
            <h4 className="font-semibold text-[#0a1b33] mb-1">Quickstart Next.js</h4>
            <p className="text-sm text-slate-500">Mulai membuat request dari Next.js dalam 5 menit.</p>
          </Link>
          <Link to="/docs/concepts" className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all hover:border-slate-300">
            <h4 className="font-semibold text-[#0a1b33] mb-1">Concepts</h4>
            <p className="text-sm text-slate-500">Pahami beda Gateway Key, Provider Key, dan Alias.</p>
          </Link>
          <Link to="/docs/provider-connections" className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all hover:border-slate-300">
            <h4 className="font-semibold text-[#0a1b33] mb-1">Provider Connections</h4>
            <p className="text-sm text-slate-500">Cara menghubungkan Groq, Gemini, Ollama, dll.</p>
          </Link>
          <Link to="/docs/limits" className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all hover:border-slate-300">
            <h4 className="font-semibold text-[#0a1b33] mb-1">Limits & Usage</h4>
            <p className="text-sm text-slate-500">Pelajari cara Token-in menangani 429 rate limits.</p>
          </Link>
          <Link to="/docs/error-handling" className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all hover:border-slate-300">
            <h4 className="font-semibold text-[#0a1b33] mb-1">Error Handling</h4>
            <p className="text-sm text-slate-500">Format error yang dikembalikan Token-in Gateway.</p>
          </Link>
          <Link to="/docs/security" className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all hover:border-slate-300">
            <h4 className="font-semibold text-[#0a1b33] mb-1">Security</h4>
            <p className="text-sm text-slate-500">Praktik keamanan penyimpan API key dan secrets.</p>
          </Link>
        </div>
      </DocSection>

      <DocSection id="core-features" title="Core features">
        <ul className="list-disc pl-5 mt-4 space-y-4">
          <li><strong>Projects:</strong> Isolasi API Key dan log antar aplikasi yang berbeda (misalnya: dev dan production).</li>
          <li><strong>Gateway API Key:</strong> Satu key yang aman digunakan di server backend untuk semua request AI.</li>
          <li><strong>Provider Connections:</strong> Brankas aman (encrypted) untuk menyimpan API key pihak ketiga milikmu.</li>
          <li><strong>Model Alias:</strong> Pemetaan model (seperti <code>free/fast</code>) agar mudah dipindah-pindah.</li>
          <li><strong>Basic Routing & Fallback:</strong> Coba hubungi provider alternatif jika provider pertama error atau over limit.</li>
          <li><strong>Logs & Usage:</strong> Pantau latensi, token estimate, dan error code.</li>
          <li><strong>Provider Directory:</strong> Temukan referensi model dan rate-limit policy dari banyak provider sekaligus.</li>
        </ul>
        
        <div className="mt-8">
          <Callout type="warning" title="Pemberitahuan Penting terkait Limits">
            Token-in tidak menaikkan limit provider kamu. Kalau akun Groq/Gemini/OpenRouter kamu terkena limit, Token-in hanya membantu mendeteksi error, mencatat logs, dan melakukan fallback jika kamu sudah mengatur provider alternatif pada Model Alias.
          </Callout>
        </div>
      </DocSection>
    </DocsShell>
  );
}

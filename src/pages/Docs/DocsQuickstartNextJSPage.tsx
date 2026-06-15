import { Rocket, Info } from "lucide-react";
import { Link } from "react-router-dom";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { Callout, InlineCode } from "../../components/docs/Callout";
import { DocsCodeBlock } from "../../components/docs/DocsCodeBlock";

const toc = [
  { id: "sebelum-mulai", title: "Sebelum mulai", level: 2 },
  { id: "step-1", title: "Step 1 — Buat project", level: 2 },
  { id: "step-2", title: "Step 2 — Generate Gateway API Key", level: 2 },
  { id: "step-3", title: "Step 3 — Connect provider key", level: 2 },
  { id: "step-4", title: "Step 4 — Install OpenAI SDK", level: 2 },
  { id: "step-5", title: "Step 5 — Add environment variables", level: 2 },
  { id: "step-6", title: "Step 6 — Create Token-in client", level: 2 },
  { id: "step-7", title: "Step 7 — Create route handler", level: 2 },
  { id: "step-8", title: "Step 8 — Test request", level: 2 },
  { id: "step-9", title: "Step 9 — Common mistakes", level: 2 },
  { id: "next-steps", title: "Next steps", level: 2 },
];

export function DocsQuickstartNextJSPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Quickstart Next.js"
        description="Buat request pertama dari project Next.js menggunakan Token-in Gateway dan OpenAI SDK."
        icon={Rocket}
      />

      <DocSection id="sebelum-mulai" title="Sebelum mulai">
        <ul className="list-none pl-0 space-y-3">
          <li className="flex items-center gap-3">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-500">1</span>
            <span>Node.js 18+ terinstall</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-500">2</span>
            <span>Sebuah aplikasi Next.js (App Router recommended)</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-500">3</span>
            <span>Akun Token-in yang sudah dibuat</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-500">4</span>
            <span>Minimal satu provider API key (misal Groq atau Gemini) yang sudah kamu punya</span>
          </li>
        </ul>
      </DocSection>

      <DocSection id="step-1" title="Step 1 — Buat project">
        <p>Di dashboard Token-in, buatlah sebuah project baru untuk mengatur aplikasi ini secara terpisah, kita beri nama <InlineCode>Webuildy AI</InlineCode>.</p>
      </DocSection>

      <DocSection id="step-2" title="Step 2 — Generate Gateway API Key">
        <p>Di dalam dashboard project, generate satu Gateway API Key. Gateway API Key dipakai oleh aplikasi kamu untuk mengenali project ini secara unik dan aman.</p>
        <Callout type="info" title="Contoh Gateway Key:">
          Sebuah key akan terlihat seperti ini: <InlineCode>tin_live_xxxxxxxxxxxxxxxxxxxxx</InlineCode>. Jangan pernah meletakkan key ini di Client Component.
        </Callout>
      </DocSection>

      <DocSection id="step-3" title="Step 3 — Connect provider key">
        <p>Token-in butuh provider key milikmu agar bisa mengeksekusi request AI tersebut. Hubungkan provider seperti Groq, Gemini, atau OpenRouter di menu Providers.</p>
        <p className="text-sm mt-3 text-slate-500 leading-relaxed italic">
          (Catatan Editor: Pada sistem produksi asli, Token-in mengenkripsi key pihak ketiga kamu. Pada UI ini data bersifat mock-up.)
        </p>
      </DocSection>

      <DocSection id="step-4" title="Step 4 — Install OpenAI SDK">
        <p>Token-in didesain fully compatible dengan OpenAI Endpoint flow. Gunakan <InlineCode>openai</InlineCode> SDK resmi.</p>
        <DocsCodeBlock code="npm install openai" language="bash" />
      </DocSection>

      <DocSection id="step-5" title="Step 5 — Add environment variables">
        <p>Buat file <InlineCode>.env.local</InlineCode> di aplikasi Next.js kamu lalu masukkan gateway key milikmu.</p>
        <DocsCodeBlock 
          filename=".env.local"
          language="env"
          code={`TOKEN_IN_API_KEY=tin_live_xxxxxxxxxxxxxxxxxxxxx
TOKEN_IN_BASE_URL=https://api.token-in.dev/v1`} 
        />
      </DocSection>

      <DocSection id="step-6" title="Step 6 — Create Token-in client">
        <p>Inisialisasi object SDK OpenAI namun menggunakan base URL Token-in. Buat file baru <InlineCode>lib/token-in.ts</InlineCode>.</p>
        <DocsCodeBlock 
          filename="lib/token-in.ts"
          language="typescript"
          code={`import OpenAI from "openai";

export const tokenIn = new OpenAI({
  apiKey: process.env.TOKEN_IN_API_KEY,
  baseURL: process.env.TOKEN_IN_BASE_URL,
});`} 
        />
      </DocSection>

      <DocSection id="step-7" title="Step 7 — Create route handler">
        <p>Buat endpoint backend kamu di <InlineCode>app/api/chat/route.ts</InlineCode> yang memanggil model alias (misalnya <InlineCode>free/fast</InlineCode>).</p>
        <DocsCodeBlock 
          filename="app/api/chat/route.ts"
          language="typescript"
          code={`import { tokenIn } from "@/lib/token-in";

export async function POST(req: Request) {
  const { message } = await req.json();

  const completion = await tokenIn.chat.completions.create({
    model: "free/fast",
    messages: [
      {
        role: "system",
        content: "Kamu adalah assistant berbahasa Indonesia yang membantu user dengan jelas.",
      },
      {
        role: "user",
        content: message,
      },
    ],
  });

  return Response.json({
    result: completion.choices[0]?.message?.content ?? "",
  });
}`} 
        />
      </DocSection>

      <DocSection id="step-8" title="Step 8 — Test request">
        <p>Jalankan server Next.js kamu dan coba hit terminal cURL berikut:</p>
        <DocsCodeBlock 
          language="bash"
          code={`curl -X POST http://localhost:3000/api/chat \\
  -H "Content-Type: application/json" \\
  -d '{"message":"Buatkan ide konten untuk SaaS Indonesia"}'`} 
        />
      </DocSection>

      <DocSection id="step-9" title="Step 9 — Common mistakes">
        <ul className="list-disc pl-5 space-y-2 mt-4 text-slate-600">
          <li><strong>API key dipakai di client component:</strong> Gateway key kamu jangan bocor lewat kode sisi frontend.</li>
          <li><strong>Lupa set baseURL:</strong> SDK akan mengontak OpenAI jika <InlineCode>baseURL</InlineCode> tidak diarahkan ke Token-in.</li>
          <li><strong>Provider key belum connected:</strong> Request akan gagal dengan Unauthorized dari Provider asli.</li>
          <li><strong>Model alias tidak aktif/tidak ada:</strong> Token-in akan melempar error HTTP 404 Model Not Found.</li>
          <li><strong>Provider terkena limit:</strong> Request akan error 429 apabila fallback tidak disiapkan.</li>
          <li><strong>Environment tidak terbaca:</strong> Lupa nge-deploy <InlineCode>TOKEN_IN_API_KEY</InlineCode> ke Vercel atau server lain.</li>
        </ul>
      </DocSection>

      <DocSection id="next-steps" title="Next steps">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <Link to="/docs/limits" className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all hover:border-slate-300">
            <h4 className="font-semibold text-[#0a1b33] mb-1">Baca Limits</h4>
            <p className="text-sm text-slate-500">Pahami platform vs provider rate limit.</p>
          </Link>
          <Link to="/docs/error-handling" className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all hover:border-slate-300">
            <h4 className="font-semibold text-[#0a1b33] mb-1">Baca Error Handling</h4>
            <p className="text-sm text-slate-500">Tangani exception secara graceful.</p>
          </Link>
          <Link to="/docs/routing-fallback" className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all hover:border-slate-300">
            <h4 className="font-semibold text-[#0a1b33] mb-1">Setup Routing & Fallback</h4>
            <p className="text-sm text-slate-500">Sistem rotasi saat limit tercapai.</p>
          </Link>
          <Link to="/docs/usage-logs" className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all hover:border-slate-300">
            <h4 className="font-semibold text-[#0a1b33] mb-1">Lihat Logs & Usage</h4>
            <p className="text-sm text-slate-500">Analisa request performance.</p>
          </Link>
        </div>
      </DocSection>
    </DocsShell>
  );
}

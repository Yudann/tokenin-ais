import { Zap } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { Callout, InlineCode } from "../../components/docs/Callout";
import { DocsCodeBlock } from "../../components/docs/DocsCodeBlock";

const toc = [
  { id: "apa-itu-streaming", title: "What is streaming?", level: 2 },
  { id: "kapan-menggunakan", title: "When to use streaming", level: 2 },
  { id: "cara-mengaktifkan", title: "How to enable", level: 2 },
  { id: "contoh-nextjs", title: "Next.js route handler example", level: 2 },
  { id: "pertimbangan", title: "Provider differences & UI", level: 2 },
];

export function DocsStreamingPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Streaming"
        description="Teknik render berkelanjutan (sepotong demi sepotong) demi UI yang terasa responsif."
        icon={Zap}
      />

      <DocSection id="apa-itu-streaming" title="What is streaming?">
        <p>Streaming Response (SSE) adalah cara pengembalian data LLM yang alih-alih merilis seluruh paragraf besar memakan 15 detik untuk memuat 4 MB text, server mengirim paket potong-kosa-kata (<InlineCode>chunks</InlineCode>) sembari LLM terus melanjutkan penulisan.</p>
      </DocSection>

      <DocSection id="kapan-menggunakan" title="When to use streaming">
        <p>Dianjurkan pada chat UI interaktif layaknya ChatGPT atau Groq Chat untuk memastikan atensi pengguna tidak ambyar menatap Spinner statis selagi mesin Cloud kehabisan nafas. Sangat <strong>Tidak dianjurkan</strong> jika kamu meminta Response format JSON terstruktur untuk dikalkulasi script lain ke database.</p>
      </DocSection>

      <DocSection id="cara-mengaktifkan" title="How to enable">
        <p>Dengan model interface OpenAI, kamu tinggal meneruskan field <InlineCode>stream: true</InlineCode> di Payload requestmu.</p>
      </DocSection>

      <DocSection id="contoh-nextjs" title="Next.js route handler example">
        <DocsCodeBlock 
          language="typescript"
          code={`import { tokenIn } from "@/lib/token-in";

export async function POST(req: Request) {
  const { messages } = await req.json();

  const str = await tokenIn.chat.completions.create({
    model: "free/smart",
    messages: messages,
    stream: true,
  });

  // Next.js standard streaming response 
  // Gunakan 'ai' SDK (Vercel AI SDK) or createDataStreamResponse 
  // untuk men-stream langsung string tsb ke Client Component anda
}`}
        />
      </DocSection>

      <DocSection id="pertimbangan" title="Provider differences & UI">
        <Callout type="info" title="Hati-hati dengan Inkonsistensi Provider">
          Tidak semua provider mengalirkan tipe data potongan SSE (Server-Sent Events) yang identik. Kadang Provider X mengirim spasi awal dan akhir berbeda dengan Y. Token-in akan memfasilitasi normalisasi ini sejauh mungkin namun developer tetap sangat disarankan untuk mengetes langsung behavior komponen frontend (contoh React Markdown) bila mengganti provider alias yang di-stream di dashboard.
        </Callout>
      </DocSection>
    </DocsShell>
  );
}

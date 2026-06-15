import { Info, ChevronDown } from "lucide-react";
import React, { useState } from "react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader } from "../../components/docs/DocHeader";
import { cn } from "../../lib/utils";

const faqs = [
  {
    q: "Apa itu Token-in?",
    a: "Token-in adalah console dan gateway AI API terpadu yang membantu men-rutekan query kamu ke beragam model LLM populer layaknya API tunggal yang seragam. Kami bukan provider melainkan fasilitator log & gateway.",
  },
  {
    q: "Apakah Token-in memberi token gratis unlimited?",
    a: "Tentu tidak. Token-in tidak mendistribusikan token komputasi model AI milik perusahaan lain. Limit token tetap berjalan sesuai kuota di akun asli penyedia aslinya (e.g., Groq milikmu).",
  },
  {
    q: "Kenapa pakai BYOK?",
    a: "Bring Your Own Key agar pengguna tidak repot soal mark-up harga dari layanan kami. Anda hanya membayar tarif orisinal provider (ataupun memakai versi Tier-Free mereka tanpa disunat kami sepeserpun).",
  },
  {
    q: "Apakah saya harus punya API key provider?",
    a: "Wajib. Tanpa mengkoneksikan minimal Google Gemini Key, OpenRouter Key, Groq API, atau provider lainnya, Token-in gagal melontarkan eksekusi generatif AI anda.",
  },
  {
    q: "Provider apa saja yang didukung?",
    a: "Token-in mensupport platform generatif unggulan seperti Groq, Gemini, OpenRouter, Ollama (Lokal host), Cloudflare Edge, Mistral, dan Claude via aggregators.",
  },
  {
    q: "Apakah bisa dipakai di Next.js?",
    a: "Sangat mudah dirajut di Next.js Route Handlers. Integrasikan key anda layaknya mengimplement OpenAI Node SDK standar secara persis tanpa lib khusus.",
  },
  {
    q: "Apakah endpoint Token-in OpenAI-compatible?",
    a: "Secara fungsionalitas core obrolan text, ya! Endpoint URL route kami dibuat untuk menipu library klien OpenAI SDK yang asumsikan server original milik dev.",
  },
  {
    q: "Apakah Token-in menaikkan limit Groq/Gemini/OpenRouter?",
    a: "Tidak. Token-in tidak mempunyai kekuatan memperbesar plafon limit perusahaan layanan aslinya. API key anda di throttle, maka respon sistem limit berlaku pada anda.",
  },
  {
    q: "Apa yang terjadi kalau provider kena limit?",
    a: "Server aslinya mengembalikan bad response 429 Limit Exceeded yang akan diuraikan Token-in atau dihantarkan menuruni jalur pendelegasian Model Fallback berupaya menembak API lain.",
  },
  {
    q: "Apa itu model alias?",
    a: "Virtual address pointer nama. Menggunakan 'free/fast' untuk melarikan query LLM ke Model mana saja, sehingga kita tidak bergantung ketat dan hardcode spesifik target LLM ID aslinya.",
  },
  {
    q: "Apa beda gateway key dan provider key?",
    a: "Provider Key adalah data otentik konektor antara Dasbor token-in terhadap Server orisinil LLM. Sementara Gateway Key hanya identitas autentikasi aman interaksi backend anda membedakan antar tenant di Gateway platform Token-in saja.",
  },
  {
    q: "Apakah bisa pakai Ollama lokal?",
    a: "Ya. Model list dapat kamu atur IP address lokal provider target koneksi port Ollama mu asalkan jaringan host endpoint nya bisa disadur router proxy cloud Tokens-in atau dari jaringan devmu.",
  },
  {
    q: "Apakah cocok untuk production?",
    a: "Fitur Pro menyempurnakan redundansi beban pengerjaan (Routing Fallback anti 429), pencatatan jejak observatif Log latency memadai untuk membackup trafik skala SaaS SMB tingkat operasional medium.",
  },
  {
    q: "Apakah logs menyimpan prompt user?",
    a: "Standar Privasi kami melingkupi redaction content log isi payload obrolan chat, Log fokus mengantarkan anda perihal meta stats, Latensi millisecond, Error codes dan Routing Provider nya.",
  },
  {
    q: "Bagaimana cara revoke API key?",
    a: "Pergi ke laman dasbor Key Project di portal web dan klik Revoke status/Hapus Key untuk membunuh kunci tersebut permanen agar tercegah akses kebocoran tak bersyarat.",
  },
];

export function DocsFaqPage() {
  return (
    <DocsShell>
      <DocHeader
        title="FAQ"
        description="Koleksi pertanyaan populer tentang cara kerja arsitektur sistem Token-in."
        icon={Info}
      />

      <div className="space-y-4 max-w-3xl mb-12">
        {faqs.map((faq, i) => (
          <FaqAccordion key={i} question={faq.q} answer={faq.a} />
        ))}
      </div>
    </DocsShell>
  );
}

const FaqAccordion: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-slate-200 bg-white rounded-2xl overflow-hidden transition-all shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "w-full px-6 py-4 flex items-center justify-between text-left font-semibold text-[#0a1b33] transition-colors",
          open ? "bg-slate-50" : "hover:bg-slate-50"
        )}
      >
        <span>{question}</span>
        <ChevronDown className={cn("h-4 w-4 text-slate-400 transition-transform duration-300", open && "rotate-180")} />
      </button>
      <div 
        className={cn(
          "grid transition-all duration-300 ease-in-out px-6",
          open ? "grid-rows-[1fr] py-4 opacity-100" : "grid-rows-[0fr] py-0 opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <p className="text-[14px] leading-relaxed text-slate-600">{answer}</p>
        </div>
      </div>
    </div>
  );
}

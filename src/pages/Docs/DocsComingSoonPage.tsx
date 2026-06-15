import { FileText } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";

export function DocsComingSoonPage() {
  return (
    <DocsShell>
      <div className="flex flex-col items-center justify-center rounded-[28px] border border-dashed border-slate-200 bg-white/70 px-6 py-16 text-center mt-12">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
          <FileText className="h-5 w-5" />
        </div>
        <h3 className="font-display text-2xl font-medium text-[#0a1b33]">Dokumentasi Segera Hadir</h3>
        <p className="mt-2 max-w-sm text-[15px] leading-7 text-slate-500">
          Halaman ini sedang dalam proses penulisan oleh tim engineer kami. Untuk bantuan spesifik, baca bagian FAQ atau hubungi developer kami.
        </p>
      </div>
    </DocsShell>
  );
}

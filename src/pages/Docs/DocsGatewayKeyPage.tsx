import { KeyRound } from "lucide-react";
import { DocsShell } from "../../components/docs/DocsShell";
import { DocHeader, DocSection } from "../../components/docs/DocHeader";
import { Callout, InlineCode } from "../../components/docs/Callout";

const toc = [
  { id: "apa-itu-gateway-key", title: "Apa itu Gateway API Key?", level: 2 },
  { id: "perbedaan", title: "Gateway API Key vs Provider Key", level: 2 },
  { id: "penamaan", title: "Naming convention", level: 2 },
  { id: "penyimpanan", title: "Where to store", level: 2 },
  { id: "apa-yang-dihindari", title: "What not to do", level: 2 },
  { id: "rotasi", title: "Rotation", level: 2 },
  { id: "revoke", title: "Revoking keys", level: 2 },
];

export function DocsGatewayKeyPage() {
  return (
    <DocsShell tocHeadings={toc}>
      <DocHeader
        title="Gateway API Key"
        description="Key otorisasi buatan Token-in yang dipakai aplikasi klien untuk berinteraksi dengan gateway."
        icon={KeyRound}
      />

      <Callout type="danger" title="Rahasia">
        Gateway key tetap secret. Walaupun Token-in memakai sistem BYOK, gateway key ini bisa dipakai untuk melakukan request melalui project kamu (dan memakai API Provider Key mu yang tersimpan).
      </Callout>

      <DocSection id="apa-itu-gateway-key" title="Apa itu Gateway API Key?">
        <p>
          Gateway API Key adalah identifier dan secret resmi yang dititipkan kepada aplikasimu (misal Next.js server). Key ini berperan sama seperti Provider key (saat kamu meminta respon AI), tetapi dengan rute mengarah kepada Token-in router agar logic mu diproteksi serta dikelolakan model fallbcaknya.
        </p>
      </DocSection>

      <DocSection id="perbedaan" title="Gateway API Key vs Provider Key">
        <div className="overflow-x-auto rounded-2xl border border-slate-200 mt-4 mb-6">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-slate-50 border-b border-slate-200/60 font-semibold text-[#0a1b33]">
              <tr>
                <th className="px-5 py-3">Komponen</th>
                <th className="px-5 py-3">Siapa Pembuatnya?</th>
                <th className="px-5 py-3">Siapa yang Menggunakan?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-5 py-3 font-medium">Gateway API Key</td>
                <td className="px-5 py-3 text-slate-600">Token-in</td>
                <td className="px-5 py-3 text-slate-600">Aplikasi / Backend Next.js milikmu</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-medium">Provider Key</td>
                <td className="px-5 py-3 text-slate-600">Groq, OpenAI, Gemini dsb.</td>
                <td className="px-5 py-3 text-slate-600">Disimpan aman dalam Token-in Vault, dipakai Token-in saat rute provider dieksekusi</td>
              </tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="penamaan" title="Naming convention">
        <p>Token-in menggunakan format rapi (standard OAuth) yang mencegah keys terekspos karena mudah dipindai git tool provider:</p>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li><strong>Production:</strong> <InlineCode>tin_live_xxxxxxxxxxxxxxxxxxxxx</InlineCode></li>
          <li><strong>Testing / Dev:</strong> <InlineCode>tin_test_xxxxxxxxxxxxxxxxxxxxx</InlineCode></li>
        </ul>
      </DocSection>

      <DocSection id="penyimpanan" title="Where to store">
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li><strong>Lokal Dev:</strong> Di dalam file <code>.env.local</code>.</li>
          <li><strong>Server Tradisional:</strong> Environment backend process variable.</li>
          <li><strong>Vercel/Cloudflare:</strong> Panel pengaturan environment / secrets project manager.</li>
        </ul>
      </DocSection>

      <DocSection id="apa-yang-dihindari" title="What not to do">
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li>💡 <strong>Don't expose in browser:</strong> DILARANG memanggil Token-in client via React Client Component (atau prefix <code>NEXT_PUBLIC_</code>). Gunakan route handlers.</li>
          <li>💡 <strong>Don't commit to GitHub:</strong> Tambahkan <code>.env.local</code> pada .gitignore wajib!</li>
          <li>💡 <strong>Don't share in screenshots:</strong> Selalu blur token-in key kamu di medsos / panduan umum.</li>
        </ul>
      </DocSection>

      <DocSection id="rotasi" title="Rotation (Pergantian berkala)">
        <p>Rotasi kunci sangat penting untuk memastikan tidak ada pencurian key berkelanjutan:</p>
        <ol className="list-decimal pl-5 mt-2 space-y-2">
          <li>Create new key dari dashboard Token-in projectmu.</li>
          <li>Deploy new env variable API key penggantinya dan tunggu live beroperasi.</li>
          <li>Revoke old key - matikan key lama di dashboard.</li>
        </ol>
      </DocSection>

      <DocSection id="revoke" title="Revoking keys">
        <p>Key lama yang direvoke akan mendapatkan 401 Unauthorized seketika. Apabila terjadi kompromi, tekan ikon "Revoke" untuk langsung melumpuhkannya.</p>
      </DocSection>
    </DocsShell>
  );
}

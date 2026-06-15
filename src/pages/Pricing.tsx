import { useState } from "react";
import { Check } from "lucide-react";
import { SiteShell } from "../components/ui/SiteShell";
import { FloatingHeader } from "../components/ui/FloatingHeader";
import { PageHero } from "../components/ui/PageHero";
import { SoftCard } from "../components/ui/SoftCard";
import { Badge } from "../components/ui/Badge";

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <SiteShell>
      <FloatingHeader />
      
      <div className="pt-24 mt-4 pb-20">
        <PageHero
          eyebrow="Pricing"
          title="Mulai gratis, upgrade saat workflow AI kamu makin serius."
          description="Token-in tidak menjual token unlimited. Kamu tetap memakai API key provider milikmu sendiri. Paket berbayar membuka fitur console, logs, fallback, dan workflow yang lebih rapi."
        />

        <div className="mt-16 text-center">
          <div className="inline-flex items-center p-1 bg-slate-200/50 rounded-[20px] transition-colors border border-slate-200/60">
            <button 
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2.5 rounded-[16px] text-sm font-semibold transition-all ${
                !isYearly ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Bulanan
            </button>
            <button 
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2.5 rounded-[16px] text-sm font-semibold transition-all relative flex items-center gap-2 ${
                isYearly ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Tahunan
              {isYearly && <span className="absolute -top-2.5 -right-2 bg-emerald-100 text-emerald-700 border border-emerald-200 text-[10px] px-1.5 py-0.5 rounded-md font-bold whitespace-nowrap hidden sm:block">Hemat 2 bulan</span>}
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {/* Free */}
          <SoftCard className="p-5 sm:p-8 flex flex-col items-start border-slate-200">
            <h3 className="font-display font-semibold text-xl text-slate-800 mb-2">Free</h3>
            <p className="text-sm text-slate-500 mb-6 h-10">Eksperimen pribadi, mahasiswa, dan dev yang baru coba AI API.</p>
            <div className="mb-6">
              <span className="text-4xl font-display font-bold text-[#0a1b33]">Rp0</span>
              <span className="text-slate-500 ml-1">/ {isYearly ? 'tahun' : 'bulan'}</span>
            </div>
            <button className="w-full py-3 px-4 bg-slate-100 font-semibold text-slate-700 rounded-xl mb-8 hover:bg-slate-200 transition-colors cursor-pointer">
              Mulai Gratis
            </button>
            
            <div className="space-y-4 w-full">
              <Feature text="1 project" />
              <Feature text="2 provider connections" />
              <Feature text="2 gateway API keys" />
              <Feature text="Basic playground" />
              <Feature text="100 request logs terakhir" />
              <Feature text="Model alias default" />
            </div>
            <div className="mt-6 pt-6 border-t border-slate-100 space-y-4 text-slate-400 w-full opacity-60">
               <Feature missing text="Tidak ada team" />
               <Feature missing text="Tidak ada custom model alias" />
               <Feature missing text="Log retention pendek" />
            </div>
          </SoftCard>

          {/* Pro */}
          <SoftCard className="p-5 sm:p-8 flex flex-col items-start border-blue-200 ring-4 ring-blue-50 relative">
            <div className="absolute top-0 right-6 sm:right-8 -translate-y-1/2">
              <Badge variant="brand" className="px-3 py-1 shadow-sm font-bold bg-blue-600 shrink-0">Paling masuk akal</Badge>
            </div>
            <h3 className="font-display font-semibold text-xl text-[#0a1b33] mb-2">Pro</h3>
            <p className="text-sm text-slate-500 mb-6 h-10">Indie hacker, frontend dev, dan builder SaaS kecil.</p>
            <div className="mb-6">
              <span className="text-4xl font-display font-bold text-[#0a1b33]">
                Rp{isYearly ? "490.000" : "49.000"}
              </span>
              <span className="text-slate-500 ml-1">/ {isYearly ? 'tahun' : 'bulan'}</span>
            </div>
            <button className="w-full py-3 px-4 bg-[#0a152d] font-semibold text-white rounded-xl mb-8 hover:bg-[#0a152d]/90 hover:scale-[1.02] transition-transform shadow-md cursor-pointer">
              Pilih Pro
            </button>
            
            <div className="space-y-4 w-full">
              <Feature text="10 projects" />
              <Feature text="10 provider connections" />
              <Feature text="20 gateway API keys" />
              <Feature text="Advanced playground" />
              <Feature text="5.000 request logs / bulan" />
              <Feature text="30 hari log retention" />
              <Feature text="Custom model alias" />
              <Feature text="Basic fallback chain" />
              <Feature text="Usage overview per project" />
            </div>
          </SoftCard>

          {/* Studio */}
          <SoftCard className="p-5 sm:p-8 flex flex-col items-start border-slate-200">
            <h3 className="font-display font-semibold text-xl text-slate-800 mb-2">Studio</h3>
            <p className="text-sm text-slate-500 mb-6 h-10">Tim kecil, agency, atau produk yang mulai punya banyak project AI.</p>
            <div className="mb-6">
              <span className="text-4xl font-display font-bold text-[#0a1b33]">
                Rp{isYearly ? "1.490.000" : "149.000"}
              </span>
              <span className="text-slate-500 ml-1">/ {isYearly ? 'tahun' : 'bulan'}</span>
            </div>
            <button className="w-full py-3 px-4 bg-white border border-slate-300 font-semibold text-slate-800 rounded-xl mb-8 hover:bg-slate-50 transition-colors cursor-pointer">
              Mulai Studio
            </button>
            
            <div className="space-y-4 w-full">
              <Feature text="Unlimited projects" />
              <Feature text="Unlimited provider connections" />
              <Feature text="Unlimited gateway API keys" />
              <Feature text="50.000 request logs / bulan" />
              <Feature text="90 hari log retention" />
              <Feature text="Team workspace (5 seats)" />
              <Feature text="Shared provider vault" />
              <Feature text="Advanced fallback chain" />
              <Feature text="Environment separation" />
            </div>
          </SoftCard>

          {/* Enterprise */}
          <SoftCard className="p-5 sm:p-8 flex flex-col items-start border-slate-200">
            <h3 className="font-display font-semibold text-xl text-slate-800 mb-2">Enterprise</h3>
            <p className="text-sm text-slate-500 mb-6 h-10">Perusahaan yang butuh compliance, SSO, audit log, atau deployment khusus.</p>
            <div className="mb-6">
              <span className="text-4xl font-display font-bold text-[#0a1b33]">Custom</span>
            </div>
            <button className="w-full py-3 px-4 bg-white border border-slate-300 font-semibold text-slate-800 rounded-xl mb-8 hover:bg-slate-50 transition-colors cursor-pointer">
              Hubungi Kami
            </button>
            
            <div className="space-y-4 w-full">
              <Feature text="Custom limits" />
              <Feature text="SSO/SAML" />
              <Feature text="Audit logs" />
              <Feature text="Dedicated support" />
              <Feature text="Custom domain gateway" />
              <Feature text="Self-hosted option" />
              <Feature text="SLA discussion" />
            </div>
          </SoftCard>
        </div>

        <section className="mt-24 max-w-4xl mx-auto px-4">
          <div className="bg-blue-50/50 border border-blue-200/50 rounded-[20px] sm:rounded-3xl p-5 sm:p-8 md:p-12 text-center text-[#0a1b33]">
            <h3 className="text-xl sm:text-2xl font-display font-bold tracking-tight mb-4">Yang kamu bayar bukan token AI-nya.</h3>
            <p className="text-[14px] sm:text-[15px] leading-relaxed max-w-2xl mx-auto opacity-80">
              Paket Token-in membayar fitur console dan workflow. Biaya token, rate limit, dan policy provider tetap mengikuti akun provider yang kamu connect.
            </p>
          </div>
        </section>

        <section className="mt-24">
          <h3 className="text-2xl font-display font-bold tracking-tight text-center mb-10 text-[#0a1b33]">FAQ Pricing</h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="space-y-2">
              <h4 className="font-semibold text-slate-800">Apakah Token-in menjual token gratis unlimited?</h4>
              <p className="text-[14px] text-slate-600">Tidak. Token-in bukan penjual token gratis unlimited.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-slate-800">Kalau pakai Pro, apakah limit Groq saya naik?</h4>
              <p className="text-[14px] text-slate-600">Tidak. Limit provider tetap mengikuti akun provider kamu.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-slate-800">Kenapa bayar kalau tetap pakai key sendiri?</h4>
              <p className="text-[14px] text-slate-600">Karena Token-in memberi gateway, logs, playground, alias model, fallback, dan workflow yang lebih rapi.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-slate-800">Bisa dipakai gratis selamanya?</h4>
              <p className="text-[14px] text-slate-600">Bisa untuk kebutuhan kecil dan eksperimen.</p>
            </div>
          </div>
        </section>

      </div>
    </SiteShell>
  );
}

function Feature({ text, missing = false }: { text: string; missing?: boolean }) {
  return (
    <div className={`flex items-start gap-3 ${missing ? 'opacity-80' : ''}`}>
      <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${missing ? 'bg-slate-200/50 text-slate-400' : 'bg-emerald-50 text-emerald-600'}`}>
        {!missing && <Check className="w-3.5 h-3.5" />}
      </div>
      <span className={`text-[14px] font-medium ${missing ? 'text-slate-500' : 'text-slate-700'}`}>{text}</span>
    </div>
  );
}

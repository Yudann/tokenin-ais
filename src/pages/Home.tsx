import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll } from "motion/react";
import { ChevronRight, Terminal, Shield, Key, PlugZap, RefreshCw, Box } from "lucide-react";
import { cn } from "../lib/utils";
import { CORE_LOGOS, MORE_FREE_LOGOS } from "../lib/logos";
import { FloatingHeader } from "../components/ui/FloatingHeader";

const SLIDER_LOGOS = [...CORE_LOGOS, ...MORE_FREE_LOGOS];

export default function Home() {
  return (
    <main className="flex flex-col items-center w-full min-h-screen pt-28 sm:pt-40 pb-16 sm:pb-32 bg-[#f9fafb] px-4 font-sans text-slate-800">
      <FloatingHeader />
      
      {/* Hero Section */}
      <section className="relative w-full max-w-[960px] mx-auto rounded-[24px] sm:rounded-[32px] md:rounded-[40px] bg-white border border-slate-200/50 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.04)] overflow-hidden min-h-[480px] h-auto md:h-[580px] flex flex-col justify-center">
        {/* Video Background */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
           <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-105 transition-transform duration-1000"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260505_101331_74f9b798-3f00-4e86-8a01-377aa16ffeaa.mp4"
          />
        </div>

        {/* Small floating developer badges */}
        <div className="absolute top-12 right-12 z-10 space-y-4 hidden md:block">
           <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="flex items-center gap-3 bg-white/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-200/50 shadow-sm">
             <div className="w-2 h-2 rounded-full bg-green-500"></div>
             <span className="text-xs font-semibold text-slate-600">Provider Connected</span>
           </motion.div>
           <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="flex items-center gap-3 bg-white/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-200/50 shadow-sm ml-8">
             <div className="w-2 h-2 rounded-full bg-blue-500"></div>
             <span className="text-xs font-semibold text-slate-600">API Key Generated</span>
           </motion.div>
           <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="flex items-center gap-3 bg-white/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-200/50 shadow-sm">
             <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
             <span className="text-xs font-semibold text-slate-600">Request Success 200</span>
           </motion.div>
        </div>

        {/* Hero Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 flex-1 px-5 sm:px-8 md:px-16 pt-16 md:pt-20 flex flex-col items-start justify-center pb-16 md:pb-24"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100/80 backdrop-blur-sm border border-slate-200 mb-6">
             <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
             <span className="text-xs font-semibold text-slate-600">v1.2 Early Access</span>
          </div>

          <h1 className="font-display text-[28px] xs:text-[34px] md:text-[56px] font-medium tracking-tight text-[#0a1b33] leading-[1.1] md:leading-[1.05] mb-6 max-w-2xl">
            Satu API key untuk<br className="hidden xs:block" />banyak AI API.
          </h1>
          <p className="font-sans text-[14px] md:text-[16px] text-[#64748b] max-w-lg mb-8 md:mb-10 leading-relaxed">
            Cari provider, connect API key milikmu, lalu pakai endpoint yang familiar di project Next.js kamu.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <Link to="/dashboard" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#0a152d] text-white px-8 py-3.5 sm:py-4 rounded-[16px] text-[14.5px] sm:text-[15px] font-semibold shadow-[0_8px_20px_rgba(10,21,45,0.15)] transition-all hover:bg-slate-800 cursor-pointer"
              >
                Mulai Gratis
              </motion.button>
            </Link>
            <Link to="/docs/quickstart/nextjs" className="w-full sm:w-auto">
               <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-white/80 backdrop-blur-xl text-slate-700 border border-slate-200 px-8 py-3.5 sm:py-4 rounded-[16px] text-[14.5px] sm:text-[15px] font-semibold transition-all hover:bg-white cursor-pointer"
                >
                  Lihat Quickstart
                </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Marquee Scroller */}
      <section className="mt-12 overflow-hidden w-full max-w-[1024px] mx-auto [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex items-center gap-4 w-max animate-marquee py-2">
          {[...SLIDER_LOGOS, ...SLIDER_LOGOS].map((logo, idx) => (
             <div
               key={`${logo.name}-${idx}`}
               className="group relative h-16 sm:h-20 px-6 sm:px-8 shrink-0 flex items-center justify-center rounded-[18px] bg-white border border-slate-200/60 shadow-sm hover:border-slate-300 hover:shadow-md transition-all overflow-hidden"
             >
               <img
                 src={logo.src}
                 alt={logo.name}
                 onError={(e) => {
                   e.currentTarget.style.display = 'none';
                   if (e.currentTarget.nextElementSibling) {
                     (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'block';
                   }
                 }}
                 className="h-6 sm:h-7 w-auto object-contain relative z-10 transition-all duration-500 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100"
               />
               <span className="hidden text-sm font-semibold text-slate-800 z-10 relative">{logo.name}</span>
             </div>
           ))}
        </div>
      </section>

      {/* Problem Section */}
      <section className="w-full max-w-[960px] mx-auto mt-32 px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-slate-900 mb-4">Setup AI API sering ribet.</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-[15px] leading-relaxed">
            Provider beda-beda, dokumentasi beda-beda, rate limit dan format request tidak konsisten.<br />Kalau kena limit, kamu harus ganti backend manual.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-white p-8 rounded-[24px] border border-slate-200 shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-5"><RefreshCw size={24} /></div>
              <h3 className="font-semibold text-slate-800 mb-2">SDK Berantakan</h3>
              <p className="text-sm text-slate-500">Tiap provider punya SDK dengan format unik yang memperlambat development.</p>
           </div>
           <div className="bg-white p-8 rounded-[24px] border border-slate-200 shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center mb-5"><Terminal size={24} /></div>
              <h3 className="font-semibold text-slate-800 mb-2">Ganti Endpoint Manual</h3>
              <p className="text-sm text-slate-500">Mencari provider cadangan memaksa kamu merombak ulang kode backend.</p>
           </div>
           <div className="bg-white p-8 rounded-[24px] border border-slate-200 shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-2xl flex items-center justify-center mb-5"><Box size={24} /></div>
              <h3 className="font-semibold text-slate-800 mb-2">Rate Limit Cepat Habis</h3>
              <p className="text-sm text-slate-500">Akun free tier sering bottleneck kalau kamu tidak punya load balancer sendiri.</p>
           </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="w-full max-w-[960px] mx-auto mt-32 px-4">
        <div className="bg-slate-900 rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-10 md:p-16 overflow-hidden relative border border-slate-800">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] opacity-50 pointer-events-none"></div>
           <div className="relative z-10 w-full max-w-xl">
             <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-white mb-6">Token-in bikin flow-nya lebih simpel.</h2>
             <div className="space-y-4">
               {["Directory Provider Lengkap", "Generate 1 Gateway Key", "Connect API Key Sendiri (BYOK)", "Copy Kode format Next.js/OpenAI", "Basic Fallback Routing"].map((item, idx) => (
                 <div key={idx} className="flex items-center gap-3">
                   <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                     <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                   </div>
                   <span className="text-slate-300 text-[14px] sm:text-[15px]">{item}</span>
                 </div>
               ))}
             </div>
           </div>
        </div>
      </section>

      {/* How it Works / Code Section */}
      <section className="w-full max-w-[960px] mx-auto mt-32 px-4 flex flex-col md:flex-row gap-16 items-center">
         <div className="w-full md:w-1/2">
             <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-slate-900 mb-4">Integrasi semudah<br/>copy. paste.</h2>
             <p className="text-slate-500 mb-10 text-[15px] leading-relaxed">
               Gunakan OpenAI SDK standard. Cukup ubah `baseURL` dan `apiKey` menggunakan gateway Token-in. Sisanya biarkan kami yang urus.
             </p>
             <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent hidden">
                {/* Visual line logic below */}
             </div>
             <div className="space-y-8">
               <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold shrink-0">1</div>
                  <div>
                    <h4 className="font-semibold text-slate-800">Create Project</h4>
                    <p className="text-sm text-slate-500 mt-1">Buat project gateway baru.</p>
                  </div>
               </div>
               <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center font-bold shrink-0">2</div>
                  <div>
                    <h4 className="font-semibold text-slate-800">Connect Provider</h4>
                    <p className="text-sm text-slate-500 mt-1">Masukkan API key aslimu ke vault aman kami.</p>
                  </div>
               </div>
               <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center font-bold shrink-0">3</div>
                  <div>
                    <h4 className="font-semibold text-slate-800">Copy Code</h4>
                    <p className="text-sm text-slate-500 mt-1">Paste kode langsung ke Next.js.</p>
                  </div>
               </div>
             </div>
         </div>
         <div className="w-full md:w-1/2">
            <div className="bg-[#111827] rounded-[24px] overflow-hidden shadow-2xl border border-slate-800">
               <div className="flex items-center px-4 py-3 bg-[#1f2937] border-b border-slate-800/50 gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-400"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                 <div className="w-3 h-3 rounded-full bg-green-400"></div>
                 <span className="ml-2 text-xs font-mono text-slate-400">app/api/chat/route.ts</span>
               </div>
               <div className="p-5 text-[13px] font-mono leading-relaxed overflow-x-auto text-slate-300">
<pre><code><span className="text-pink-400">import</span> OpenAI <span className="text-pink-400">from</span> <span className="text-green-300">"openai"</span>;

<span className="text-pink-400">const</span> client = <span className="text-pink-400">new</span> <span className="text-yellow-200">OpenAI</span>({`{`}
  apiKey: process.env.<span className="text-blue-300">TOKEN_IN_API_KEY</span>,
  baseURL: <span className="text-green-300">"https://api.token-in.dev/v1"</span>,
{`}`});

<span className="text-pink-400">const</span> response = <span className="text-pink-400">await</span> client.chat.completions.<span className="text-blue-300">create</span>({`{`}
  model: <span className="text-green-300">"free/fast"</span>,
  messages: [
    {`{`}
      role: <span className="text-green-300">"user"</span>,
      content: <span className="text-green-300">"Buatkan copywriting."</span>,
    {`}`}
  ],
{`}`});</code></pre>
               </div>
            </div>
         </div>
      </section>

      {/* Security Section */}
      <section className="w-full max-w-[960px] mx-auto mt-32 px-4 text-center">
         <div className="inline-flex w-16 h-16 bg-green-50 text-green-600 rounded-3xl items-center justify-center mb-6">
            <Shield size={32} />
         </div>
         <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-slate-900 mb-4">API key tetap milikmu.</h2>
         <p className="text-slate-500 max-w-xl mx-auto text-[15px] leading-relaxed mb-8">
           Token-in memakai pola <b>Bring Your Own Key</b>. Kami tidak menjual token unlimited ilegal.
           User connect provider key sendiri secara aman.
         </p>
         <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-slate-600">
           <div className="bg-white px-4 py-2 border border-slate-200 rounded-xl shadow-sm flex items-center gap-2">
             <Key size={16} /> Disimpan terenkripsi
           </div>
           <div className="bg-white px-4 py-2 border border-slate-200 rounded-xl shadow-sm flex items-center gap-2">
             <RefreshCw size={16} /> Cabut kapan saja
           </div>
           <div className="bg-white px-4 py-2 border border-slate-200 rounded-xl shadow-sm flex items-center gap-2">
             <Shield size={16} /> Logs rahasia & aman
           </div>
         </div>
      </section>

      {/* Final CTA */}
      <section className="w-full max-w-[800px] mx-auto mt-32 mb-16 px-4">
         <div className="bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-12 flex flex-col items-center text-center border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-slate-100 rounded-full mix-blend-multiply blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-50 py-10 rounded-full mix-blend-multiply blur-3xl"></div>
            
            <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-slate-900 mb-4 relative z-10 leading-tight">
              Bangun fitur AI tanpa<br className="hidden xs:block" />setup provider satu-satu.
            </h2>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mt-8 relative z-10 w-full sm:w-auto">
              <Link to="/dashboard" className="w-full sm:w-auto">
                <button className="w-full bg-[#0a152d] text-white px-8 py-3.5 rounded-xl text-[14px] font-semibold transition-all shadow-[0_8px_16px_rgba(10,21,45,0.12)] hover:bg-slate-800 cursor-pointer">
                  Mulai Gratis
                </button>
              </Link>
              <Link to="/docs" className="w-full sm:w-auto">
                <button className="w-full bg-white text-slate-700 border border-slate-200 px-8 py-3.5 rounded-xl text-[14px] font-semibold transition-all hover:bg-slate-50 cursor-pointer">
                  Baca Docs
                </button>
              </Link>
            </div>
         </div>
      </section>
    </main>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight, ExternalLink } from "lucide-react";
import { SiteShell } from "../components/ui/SiteShell";
import { FloatingHeader } from "../components/ui/FloatingHeader";
import { PageHero } from "../components/ui/PageHero";
import { SoftCard } from "../components/ui/SoftCard";
import { Badge } from "../components/ui/Badge";
import { providerLogos } from "../lib/mock-data";

const FILTERS = ["Semua", "Text", "Vision", "Image", "Audio", "Code", "Local", "Free models", "OpenAI-compatible"];

export default function Directory() {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProviders = providerLogos.filter((provider) => {
    const matchesFilter = activeFilter === "Semua" || provider.tags.includes(activeFilter) || provider.endpoint === activeFilter;
    const matchesSearch = provider.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          provider.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <SiteShell>
      <FloatingHeader />
      
      <div className="pt-24 mt-4">
        <PageHero
          eyebrow="Directory"
          title="Cari provider AI tanpa buka banyak tab."
          description="Lihat provider, model, modality, free-tier notes, dan cara connect API key dari satu tempat."
          primaryAction={
            <a href="#providers" className="bg-[#0a152d] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#0a152d]/90 transition-colors shadow-md text-center block w-full sm:w-auto">
              Lihat Provider
            </a>
          }
          secondaryAction={
            <Link to="/docs/quickstart/nextjs" className="bg-white text-slate-700 border border-slate-200/60 px-6 py-3 rounded-xl font-semibold hover:bg-slate-50 transition-colors shadow-sm text-center block w-full sm:w-auto">
              Baca Quickstart
            </Link>
          }
        />

        <div id="providers" className="mt-16 space-y-8">
          {/* Search + Filters */}
          <div className="flex flex-col space-y-6">
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Cari Groq, Gemini, Qwen, Kimi..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-200/80 rounded-[18px] py-3.5 pl-12 pr-4 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0a152d]/10 focus:border-[#0a152d]/30 shadow-sm transition-all text-[15px]"
              />
            </div>

            <div className="flex overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap items-center gap-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden shrink-0">
              {FILTERS.map(filter => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-[14px] text-[13px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    activeFilter === filter 
                      ? "bg-[#0a152d] text-white shadow-md" 
                      : "bg-white text-slate-600 border border-slate-200/60 hover:bg-slate-50 hover:text-slate-800 shadow-sm"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Provider Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProviders.map((provider) => (
              <SoftCard key={provider.name} className="flex flex-col h-full p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-[14px] border border-slate-100 flex items-center justify-center bg-white shadow-sm overflow-hidden shrink-0">
                      <img 
                        src={provider.logo} 
                        alt={provider.name} 
                        className="w-8 h-8 object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          if (e.currentTarget.nextElementSibling) {
                            (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'block';
                          }
                        }}
                      />
                      <span className="hidden text-xs font-bold">{provider.name.substring(0, 2)}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold tracking-tight text-slate-800 text-lg">{provider.name}</h3>
                      <p className="text-[13px] text-slate-500 font-medium">{provider.endpoint}</p>
                    </div>
                  </div>
                  <Badge variant={
                    provider.status === "Recommended" ? "success" : 
                    provider.status === "Popular" ? "brand" : "default"
                  }>
                    {provider.status}
                  </Badge>
                </div>
                
                <p className="text-[14px] text-slate-600 leading-relaxed mb-6 flex-1">
                  {provider.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {provider.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[11px] font-semibold text-slate-500">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="bg-blue-50/50 border border-blue-100/50 rounded-xl p-3 mb-6">
                  <p className="text-[12px] font-medium text-slate-600 line-clamp-2">
                    <span className="text-blue-600 font-semibold mr-1">Info:</span>
                    {provider.freeTierNote}
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-auto">
                  <button className="flex-1 bg-white border border-slate-200 text-slate-700 py-2.5 rounded-xl text-[13px] font-semibold hover:bg-slate-50 transition-colors">
                    Detail
                  </button>
                  <Link to="/dashboard" className="flex-1 bg-[#0a152d] text-white py-2.5 rounded-xl text-[13px] font-semibold hover:bg-[#0a152d]/90 transition-colors flex items-center justify-center gap-1.5">
                    Connect <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </SoftCard>
            ))}
          </div>

          {filteredProviders.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-slate-500 font-medium">Tidak ada provider yang cocok dengan pencarian.</p>
            </div>
          )}

          {/* Comparison Strip */}
          <div className="mt-24 bg-white rounded-[20px] sm:rounded-[32px] border border-slate-200/60 p-6 sm:p-8 shadow-sm grid grid-cols-2 md:flex md:flex-wrap md:justify-between items-center gap-6 sm:gap-8">
            <div className="text-center flex-1 min-w-[120px]">
              <div className="text-3xl sm:text-4xl font-display font-bold text-[#0a1b33] mb-2">14+</div>
              <div className="text-sm font-semibold text-slate-500">Provider</div>
            </div>
            <div className="w-px h-12 bg-slate-200 hidden md:block shrink-0"></div>
            <div className="text-center flex-1 min-w-[120px]">
              <div className="text-3xl sm:text-4xl font-display font-bold text-[#0a1b33] mb-2">50+</div>
              <div className="text-sm font-semibold text-slate-500">Model Alias</div>
            </div>
            <div className="w-px h-12 bg-slate-200 hidden md:block shrink-0"></div>
            <div className="text-center flex-1 min-w-[120px]">
              <div className="text-3xl sm:text-4xl font-display font-bold text-[#0a1b33] relative inline-flex mb-2">
                BYOK
                <span className="absolute -top-1 -right-4 w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              </div>
              <div className="text-sm font-semibold text-slate-500">Ready</div>
            </div>
            <div className="w-px h-12 bg-slate-200 hidden md:block shrink-0"></div>
            <div className="text-center flex-1 min-w-[120px]">
              <div className="text-3xl sm:text-4xl font-display font-bold text-[#0a1b33] mb-2"><ExternalLink className="mx-auto w-6 h-6 sm:w-8 sm:h-8" /></div>
              <div className="text-sm font-semibold text-slate-500">Next.js Quickstart</div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-24 mb-16 text-center max-w-2xl mx-auto space-y-6 px-4">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0a1b33] leading-tight">
              Sudah tahu provider yang mau dipakai?
            </h2>
            <p className="text-slate-500 text-base sm:text-lg">
              Generate Gateway Key, connect API key milikmu, dan mulai request pertama.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-4 w-full sm:w-auto">
              <Link to="/register" className="bg-[#0a152d] text-white px-8 py-3.5 rounded-xl font-semibold hover:scale-105 transition-transform shadow-lg text-center cursor-pointer">
                Mulai Gratis
              </Link>
              <Link to="/docs" className="bg-white text-slate-700 border border-slate-200/80 px-8 py-3.5 rounded-xl font-semibold hover:bg-slate-50 transition-colors shadow-sm text-center cursor-pointer">
                Baca Docs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

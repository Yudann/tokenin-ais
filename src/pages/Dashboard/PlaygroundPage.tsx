import React, { useState } from "react";
import { Play, Settings2, RotateCcw, Sparkles } from "lucide-react";
import { PageTransition } from "../../components/dashboard/page-transition";
import { ContentWrapper } from "../../components/dashboard/content-wrapper";
import { CustomSelect } from "../../components/ui/Dropdown";
import { FormField, TextInput, Textarea } from "../../components/ui/FormElements";
import { useToast } from "../../components/ui/Toast";

export function PlaygroundPage() {
  const toast = useToast();
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [activeAlias, setActiveAlias] = useState("free/fast (Groq / llama-3.3)");
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(1024);
  const [systemPrompt, setSystemPrompt] = useState("You are a helpful programming assistant specialized in resolving API issues.");

  const handleTest = () => {
    if (!prompt.trim()) {
      toast.error("Prompt cannot be empty");
      return;
    }
    toast.info("Sending prompt request payload to router...");
    setResponse("");
    
    setTimeout(() => {
      setResponse("Loading...\n\n(Ini adalah environment mock untuk test. Provider key tidak langsung terhubung di live preview sandbox ini.)\n\n```json\n{\n  \"status\": \"success\",\n  \"latency\": \"380ms\",\n  \"tokens\": {\n    \"input\": 114,\n    \"output\": 340\n  },\n  \"target_model\": \"llama-3.3-70b-versatile\",\n  \"gating_endpoint\": \"api.groq.com/openai/v1\"\n}\n```\n\nMembalas: " + prompt);
      toast.success("Response received from gateway!", "Status 200 OK — 380ms latency");
    }, 800);
  };

  const handleReset = () => {
    setPrompt("");
    setResponse("");
    setTemperature(0.7);
    setMaxTokens(1024);
    setSystemPrompt("");
    toast.success("Settings Reset successful");
  };

  const aliasOptions = [
    { value: "free/fast (Groq / llama-3.3)", label: "free/fast (Groq / llama-3.3)" },
    { value: "free/code (OpenRouter / qwen)", label: "free/code (OpenRouter / qwen)" },
    { value: "free/smart (Gemini / flash)", label: "free/smart (Gemini / flash)" },
  ];

  return (
    <PageTransition className="w-full flex h-full">
      <div className="flex-1 min-w-0 flex flex-col h-full">
        <ContentWrapper className="pb-0 flex-1 flex flex-col pt-6 h-full">
          <div className="flex items-center justify-between mb-4">
             <div>
               <h1 className="text-xl font-bold text-[#0f172a] tracking-tight font-display">Playground</h1>
               <p className="text-[13px] text-slate-500 mt-1">Tes alias dan provider sebelum mendeploy integrasi Anda di production server.</p>
             </div>
          </div>
          
          <div className="flex-1 flex flex-col lg:flex-row gap-0 min-h-0 bg-white border border-[rgba(148,163,184,0.22)] rounded-t-2xl shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] overflow-hidden">
            
            {/* Left config side panel */}
            <div className="w-full lg:w-[320px] border-b lg:border-b-0 lg:border-r border-slate-200/60 bg-[#f8fafc] flex flex-col shrink-0 max-h-[240px] lg:max-h-none">
              <div className="p-4 border-b border-slate-200/60 flex items-center justify-between bg-slate-50">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">Dashboard Settings</span>
                <button 
                  onClick={handleReset}
                  className="p-1.5 hover:bg-slate-250/50 rounded-lg text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                  title="Reset configurations"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
              
              <div className="p-4 overflow-y-auto space-y-6 flex-1" data-lenis-prevent>
                <FormField label="Target Model Alias">
                  <CustomSelect
                    value={activeAlias}
                    onChange={setActiveAlias}
                    options={aliasOptions}
                  />
                </FormField>

                <div className="space-y-4 pt-4 border-t border-slate-200/60">
                  <div className="flex items-center justify-between">
                    <label className="text-[12px] font-bold text-slate-755 uppercase tracking-wider">Temperature</label>
                    <span className="text-[11px] text-slate-400 font-mono font-bold">{temperature}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="2" 
                    step="0.1" 
                    value={temperature} 
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    className="w-full accent-[#0a152d] cursor-pointer" 
                  />
                  
                  <div className="flex items-center justify-between">
                    <label className="text-[12px] font-bold text-slate-755 uppercase tracking-wider">Max Outputs Tokens</label>
                    <span className="text-[11px] text-slate-400 font-mono font-bold">{maxTokens}</span>
                  </div>
                  <input 
                    type="range" 
                    min="256" 
                    max="8192" 
                    step="256" 
                    value={maxTokens} 
                    onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                    className="w-full accent-[#0a152d] cursor-pointer" 
                  />
                </div>

                <FormField label="System Prompt Rules">
                  <Textarea 
                    className="h-28 resize-none font-medium leading-normal"
                    placeholder="You are a helpful assistant..."
                    value={systemPrompt}
                    onChange={(e) => setSystemPrompt(e.target.value)}
                  />
                </FormField>
              </div>
            </div>

            {/* Right Chat and Work Area */}
            <div className="flex-1 flex flex-col min-w-0 bg-white">
              <div className="flex-1 p-5 overflow-y-auto" data-lenis-prevent>
                 {response ? (
                   <div className="prose prose-sm prose-slate max-w-none prose-p:leading-relaxed">
                     <pre className="bg-slate-50 text-slate-800 border border-slate-200 rounded-xl p-4 font-mono text-[13px] whitespace-pre-wrap font-semibold leading-relaxed shadow-sm">{response}</pre>
                   </div>
                 ) : (
                   <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-2 select-none">
                     <Sparkles className="w-5 h-5 text-slate-300" />
                     <span className="text-[12.5px] font-semibold">Response will appear here. Submit a prompt below.</span>
                   </div>
                 )}
              </div>

              <div className="p-4 border-t border-slate-105 bg-white">
                 <div className="relative border border-slate-205 rounded-2xl bg-white shadow-xs focus-within:border-[#0a152d] focus-within:ring-2 focus-within:ring-[#0a152d]/10 transition-shadow">
                   <textarea 
                     value={prompt}
                     onChange={(e) => setPrompt(e.target.value)}
                     onKeyDown={(e) => {
                       if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                         e.preventDefault();
                         handleTest();
                       }
                     }}
                     placeholder="Tulis prompt tes disini..."
                     className="w-full min-h-[60px] max-h-[200px] resize-none bg-transparent p-4 text-[13px] text-slate-800 placeholder:text-slate-400 outline-none font-medium leading-relaxed"
                   />
                   <div className="flex items-center justify-between px-3 py-2 border-t border-slate-100 bg-slate-50/50 rounded-b-2xl">
                     <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                        Press Ctrl+Enter to send
                     </div>
                     <button 
                       onClick={handleTest}
                       className="bg-[#0a152d] text-white p-2 rounded-xl hover:bg-[#13203d] transition-all cursor-pointer flex items-center justify-center shadow-sm"
                     >
                       <Play className="w-4 h-4 fill-white" />
                     </button>
                   </div>
                 </div>
              </div>
            </div>

          </div>
        </ContentWrapper>
      </div>
    </PageTransition>
  );
}

import React, { useState } from "react";
import { PageTransition } from "../../components/dashboard/page-transition";
import { ContentWrapper } from "../../components/dashboard/content-wrapper";
import { DashboardHeader } from "../../components/dashboard/dashboard-header";
import { SectionCard, CardHeader } from "../../components/dashboard/section-card";
import { FormField, TextInput, Switch } from "../../components/ui/FormElements";
import { CustomSelect } from "../../components/ui/Dropdown";
import { useToast } from "../../components/ui/Toast";

export function SettingsPage() {
  const toast = useToast();
  const [fullName, setFullName] = useState("Yudawan R");
  const [themeMode, setThemeMode] = useState("System (Default)");
  const [enable2fa, setEnable2fa] = useState(false);
  const [enableEmailAlert, setEnableEmailAlert] = useState(true);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Profile Updated", "Perubahan profil berhasil disimpan.");
  };

  const themeOptions = [
    { value: "System (Default)", label: "System (Default)" },
    { value: "Light", label: "Light Mode Selection" },
    { value: "Dark", label: "Dark Mode Selection" },
  ];

  return (
    <PageTransition className="w-full">
      <ContentWrapper className="max-w-4xl mx-auto">
        <DashboardHeader 
          title="Settings" 
          subtitle="Kelola profil akun, preferensi UI, dan keamanan."
        />

        <div className="space-y-6">
          
          {/* Profile Panel */}
          <SectionCard>
            <CardHeader title="Profile" subtitle="Informasi profil personal akun kamu." />
            <form onSubmit={handleSaveProfile} className="space-y-5 max-w-lg mt-4">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-16 h-16 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                  <img src="https://ui-avatars.com/api/?name=User&background=f1f5f9&color=64748b" alt="User Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <button 
                    type="button"
                    onClick={() => toast.info("Avatar adjustment mock action.")}
                    className="bg-white border border-slate-200 text-slate-700 px-3 py-1.5 rounded-xl text-[12px] font-semibold hover:bg-slate-50 transition-colors shadow-sm cursor-pointer"
                  >
                    Change Avatar
                  </button>
                </div>
              </div>

              <FormField label="Full Name" required>
                <TextInput 
                  type="text" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </FormField>

              <FormField label="Email Address" hint="Email harus diganti lewat provider autentikasi SSO.">
                <TextInput 
                  type="email" 
                  value="yudannnnn80@gmail.com"
                  readOnly
                  className="bg-slate-50 border-slate-150 text-slate-400 font-medium cursor-not-allowed"
                />
              </FormField>

              <div className="pt-2">
                 <button 
                   type="submit"
                   className="bg-[#0a152d] text-white px-4 py-2 rounded-xl text-[13px] font-semibold hover:bg-[#13203d] transition-all shadow-sm cursor-pointer"
                 >
                    Save Changes
                 </button>
              </div>
            </form>
          </SectionCard>

          {/* Preferences */}
          <SectionCard>
            <CardHeader title="Preferences" subtitle="Pengaturan tampilan UI dan warning notifications." />
            <div className="space-y-6 max-w-lg mt-4">
               <FormField label="Console Color Theme">
                 <CustomSelect
                   value={themeMode}
                   onChange={setThemeMode}
                   options={themeOptions}
                 />
               </FormField>

               <div className="pt-2 border-t border-slate-100 space-y-4">
                 <Switch
                   checked={enableEmailAlert}
                   onCheckedChange={(checked) => {
                     setEnableEmailAlert(checked);
                     toast.success(checked ? "Email alert enabled" : "Email alert disabled");
                   }}
                   label="Send Email Limit Alerts"
                   description="Terima notifikasi darurat saat provider connection milikmu mengalami 429 atau token quota habis."
                 />
               </div>
            </div>
          </SectionCard>

          {/* Security */}
          <SectionCard>
            <CardHeader title="Security" subtitle="Konfigurasi mekanisme otentikasi lapis dua." />
            <div className="space-y-4 max-w-lg mt-4">
               <div className="flex items-center justify-between p-4 border border-slate-200/70 rounded-2xl bg-slate-50/20">
                 <div>
                   <h4 className="text-[13px] font-bold text-slate-800">Two-factor Authentication (2FA)</h4>
                   <p className="text-xs text-slate-500 mt-1 leading-relaxed">Tambah lapis pelindung login menggunakan Google Authenticator atau Authy.</p>
                 </div>
                 <Switch
                   checked={enable2fa}
                   onCheckedChange={(checked) => {
                     setEnable2fa(checked);
                     toast.info(checked ? "Mengaktifkan wizard 2FA..." : "Mematikan proteksi 2FA...");
                   }}
                 />
               </div>
            </div>
          </SectionCard>

        </div>
      </ContentWrapper>
    </PageTransition>
  );
}

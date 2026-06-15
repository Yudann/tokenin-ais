import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Chrome, Github } from "lucide-react";
import { motion } from "motion/react";
import { AuthLayout, SocialButton, InputGroup, AuthDivider } from "../components/ui/AuthLayout";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthLayout
      heading="Mulai pakai Token-in"
      description="Generate gateway key, connect provider, dan kirim request pertama dari project kamu."
      steps={[
        { number: 1, text: "Buat akun developer", active: true },
        { number: 2, text: "Create project pertama" },
        { number: 3, text: "Connect provider key" },
      ]}
    >
      <div className="space-y-2">
        <h2 className="font-display text-3xl font-medium tracking-tight text-white">Buat akun Token-in</h2>
        <p className="text-sm text-white/45">Mulai dari free plan. Connect API key provider milikmu kapan saja.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <SocialButton icon={Chrome} label="Google" />
        <SocialButton icon={Github} label="GitHub" />
      </div>

      <AuthDivider />

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-2 gap-4">
          <InputGroup label="First Name" type="text" placeholder="Yudan" />
          <InputGroup label="Last Name" type="text" placeholder="Toro" />
        </div>
        
        <InputGroup label="Email" type="email" placeholder="yudan@example.com" />
        
        <InputGroup 
          label="Password" 
          type={showPassword ? "text" : "password"} 
          placeholder="••••••••" 
          helperText="Minimal 8 karakter."
          rightElement={
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              className="p-1"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          }
        />

        <motion.button 
          whileTap={{ scale: 0.98 }}
          type="submit" 
          className="mt-4 h-14 w-full rounded-2xl bg-white font-semibold text-[#0a152d] shadow-[0_20px_60px_rgba(255,255,255,0.08)] transition-all hover:bg-white/90"
        >
          Buat Akun
        </motion.button>
      </form>

      <div className="text-center pt-2">
        <p className="text-sm text-white/60">
          Sudah punya akun? <Link to="/login" className="text-white font-medium hover:underline">Masuk</Link>
        </p>
      </div>
    </AuthLayout>
  );
}

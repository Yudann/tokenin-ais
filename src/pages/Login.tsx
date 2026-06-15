import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Chrome, Github } from "lucide-react";
import { motion } from "motion/react";
import { AuthLayout, SocialButton, InputGroup, AuthDivider } from "../components/ui/AuthLayout";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthLayout
      heading="Masuk ke console Token-in"
      description="Kelola project, provider, gateway key, dan request logs dari satu tempat."
      steps={[
        { number: 1, text: "Masuk ke console", active: true },
        { number: 2, text: "Pilih project" },
        { number: 3, text: "Pantau request" },
      ]}
    >
      <div className="space-y-2">
        <h2 className="font-display text-3xl font-medium tracking-tight text-white">Masuk ke Token-in</h2>
        <p className="text-sm text-white/45">Kelola project, API key, provider, dan request logs kamu.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <SocialButton icon={Chrome} label="Google" />
        <SocialButton icon={Github} label="GitHub" />
      </div>

      <AuthDivider />

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <InputGroup label="Email" type="email" placeholder="john@example.com" />
        
        <InputGroup
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="••••••••"
          action={<Link to="#" className="text-xs font-semibold text-white/55 hover:text-white transition-colors">Lupa password?</Link>}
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
          Masuk
        </motion.button>
      </form>

      <div className="text-center pt-2">
        <p className="text-sm text-white/60">
          Belum punya akun? <Link to="/register" className="text-white font-medium hover:underline">Buat akun</Link>
        </p>
      </div>
    </AuthLayout>
  );
}

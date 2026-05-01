import { Sparkles } from "lucide-react";

export default function PromoCard() {
  return (
    <div className="relative rounded-[22px] border border-white/[0.06] shadow-[0_20px_50px_rgba(0,0,0,0.75)]h-full flex flex-col justify-center items-center text-center p-5 overflow-hidden bg-[#0B1220]">
      {/* 🌌 Base vertical gradient (sets the environment) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#0B1220_0%,#0B1220_40%,#0E2A32_75%,#14414B_100%)]" />

      {/* 🌊 Large atmospheric glow (deep + wide) */}
      <div className="absolute bottom-[-70px] left-1/2 -translate-x-1/2 w-[340px] h-[220px] bg-cyan-400/40 blur-[120px] rounded-full" />

      {/* 🔥 Inner brighter glow (adds intensity) */}
      <div className="absolute bottom-[-30px] left-1/2 -translate-x-1/2 w-[240px] h-[150px] bg-teal-300/30 blur-[70px] rounded-full" />

      {/* 🎯 Radial blend to smooth transition */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_85%,rgba(45,212,191,0.25),transparent_60%)]" />

      {/* ✨ Top subtle highlight */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.06),transparent_25%)]" />

      {/* CONTENT */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Icon */}
        <div className="w-11 h-11 rounded-full bg-white/[0.05] border border-white/[0.08] grid place-items-center backdrop-blur-sm">
          <Sparkles size={18} className="text-white/90" />
        </div>

        {/* Title */}
        <h2 className="mt-5 text-[14px] text-white font-semibold leading-[1.3] tracking-tight">
          Unlimited Access
          <br />
          to Trading AI Bots!
        </h2>

        {/* Description */}
        <p className="mt-2 text-[11px] text-white/40 max-w-[200px] leading-relaxed">
          Get the best premium plans with access to cutting edge smart
          auto-trading features.
        </p>

        {/* Button */}
        <button className="mt-5 px-4 py-2 bg-white text-black rounded-full text-[12px] font-semibold shadow-[0_8px_30px_rgba(255,255,255,0.25)] hover:scale-[1.03] transition-all duration-200">
          Try It Now →
        </button>
      </div>
    </div>
  );
}

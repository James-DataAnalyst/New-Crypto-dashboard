import { RefreshCw } from "lucide-react";

const tokens = {
  TON: {
    src: "https://cryptologos.cc/logos/toncoin-ton-logo.png?v=026",
    bg: "bg-[#2AABEE]",
  },
  USDT: {
    src: "https://cryptologos.cc/logos/tether-usdt-logo.png?v=026",
    bg: "bg-[#26A17B]",
  },
};

const labels = [0, 25, 50, 75, 100];
const progress = 40; // your knob

export default function QuickSwap() {
  return (
    <div className="rounded-[22px] p-4 bg-[#0B1220] border border-white/[0.05] shadow-[0_20px_60px_rgba(0,0,0,0.8)] h-full flex flex-col justify-between relative overflow-hidden">
      {/* 🔥 subtle glow */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[200px] h-[120px] bg-cyan-400/10 blur-[80px]" />

      {/* HEADER */}
      <div className="flex justify-between items-center mb-2 relative z-10">
        <h2 className="text-sm text-white/90 font-medium">Quick Swap</h2>
        <button className="text-[10px] px-2 py-1 rounded-full bg-white/[0.05] text-white/50 border border-white/[0.06]">
          All Currencies
        </button>
      </div>

      {/* CONTENT */}
      <div className="space-y-3 relative z-10">
        {/* SEND */}
        <div className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] rounded-xl p-2.5 border border-white/[0.08] backdrop-blur-md">
          <div className="flex justify-between items-center">
            <div className="flex gap-2 items-center">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${tokens.TON.bg}`}
              >
                <img src={tokens.TON.src} className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-white/40">Send</p>
                <p className="text-[13px] text-white font-medium">TON</p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-[10px] text-white/40">Balance 204.48</p>
              <p className="text-[13px] text-white font-medium">54.87</p>
            </div>
          </div>

          {/* 🔥 ELITE SLIDER */}
          {/* 🔥 ELITE PRO SLIDER */}
          <div className="mt-3 relative">
            <div className="relative h-[14px] flex items-center">
              {/* TRACK BASE */}
              <div className="absolute w-full h-[4px] rounded-full bg-white/[0.06]" />

              {/* 🔥 DYNAMIC FIELD (CENTER GLOW SPREAD) */}
              <div
                className="absolute h-[14px] rounded-full pointer-events-none"
                style={{
                  width: "45%",
                  background: `
          radial-gradient(circle at right, rgba(56,248,255,0.9) 0%, rgba(56,248,255,0.4) 20%, rgba(56,248,255,0.15) 40%, transparent 70%)
        `,
                  filter: "blur(6px)",
                }}
              />

              {/* 🔥 PROGRESS CORE */}
              <div
                className="absolute h-[6px] rounded-full"
                style={{
                  width: "45%",
                  background:
                    "linear-gradient(90deg, rgba(34,211,238,0.4), rgba(56,248,255,1))",
                  boxShadow: "0 0 25px rgba(56,248,255,0.8)",
                }}
              />

              {/* 🔥 SCALING TICKS */}
              <div className="absolute w-full flex justify-between items-center px-1">
                {[...Array(25)].map((_, i) => {
                  const progress = 45; // knob %
                  const pos = (i / 24) * 100;
                  const dist = Math.abs(pos - progress);

                  const scale = Math.max(0.3, 1 - dist / 40);
                  const opacity = Math.max(0.15, 1 - dist / 50);

                  return (
                    <div
                      key={i}
                      style={{
                        height: `${6 + scale * 10}px`,
                        opacity,
                      }}
                      className="w-[1px] bg-white/80 transition-all duration-300"
                    />
                  );
                })}
              </div>

              {/* 🔥 ELITE KNOB */}
              <div
                className="absolute top-1/2 -translate-y-1/2"
                style={{ left: "45%" }}
              >
                <div className="relative -translate-x-1/2">
                  {/* OUTER ENERGY RING */}
                  <div className="absolute inset-0 w-6 h-6 bg-cyan-400/40 rounded-full blur-xl animate-pulse" />

                  {/* MID GLOW */}
                  <div className="absolute inset-0 w-4 h-4 bg-cyan-300 rounded-full blur-md" />

                  {/* CORE */}
                  <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_12px_rgba(255,255,255,1)]" />
                </div>
              </div>
            </div>

            {/* 🔥 SCALE LABELS */}

            <div className="flex justify-between text-[9px] text-white/30 mt-1 px-1">
              {labels.map((value) => {
                // 🔥 snap progress to nearest step (0,25,50...)
                const snapped = Math.round(progress / 25) * 25;

                const isActive = value === snapped;

                return (
                  <span
                    key={value}
                    className={`transition-all duration-300 ${
                      isActive ? "text-cyan-300 scale-110" : ""
                    }`}
                  >
                    {value}%
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* SWITCH */}
        <div className="flex justify-center">
          <button className="w-10 h-10 rounded-full bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/[0.08] grid place-items-center shadow-inner hover:scale-105 transition">
            <RefreshCw size={14} className="text-white/80" />
          </button>
        </div>

        {/* RECEIVE */}
        <div className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] rounded-xl p-2.5 border border-white/[0.08] backdrop-blur-md">
          <div className="flex justify-between items-center">
            <div className="flex gap-2 items-center">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${tokens.USDT.bg}`}
              >
                <img src={tokens.USDT.src} className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-white/40">Receive</p>
                <p className="text-[13px] text-white font-medium">USDT</p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-[10px] text-white/40">Updated Balance</p>
              <p className="text-[13px] text-white font-medium">436.16</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <button className="mt-2 w-full py-2 rounded-xl bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-500 text-black text-[13px] font-semibold shadow-[0_0_25px_rgba(56,248,255,0.4)] hover:scale-[1.02] transition">
        Swap Now
      </button>
    </div>
  );
}

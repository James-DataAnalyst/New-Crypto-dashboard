import { motion } from "framer-motion";
import MiniChart from "./MiniChart";

const coinMeta = {
  BTC: {
    src: "https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=026",
    tile: "bg-[#F6B91A]",
    glow: "from-[#F6B91A]/20",
  },
  ETH: {
    src: "https://cryptologos.cc/logos/ethereum-eth-logo.png?v=026",
    tile: "bg-[#4F7DF3]",
    glow: "from-[#4F7DF3]/25",
  },
  SOL: {
    src: "https://cryptologos.cc/logos/solana-sol-logo.png?v=026",
    tile: "bg-white",
    glow: "from-white/12",
  },
};

export default function CoinCard({ coin }) {
  const positive = coin.change.includes("+");
  const meta = coinMeta[coin.code];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="
  relative rounded-[22px] overflow-hidden
  bg-[#111827]
  border border-white/[0.06]
  shadow-[0_18px_45px_rgba(0,0,0,0.55)]
  p-5
  h-full flex flex-col
"
    >
      <div
        className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${meta.glow} to-transparent blur-2xl`}
      />

      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl ${meta.tile} flex items-center justify-center shadow-[0_0_24px_rgba(255,255,255,0.08)]`}
            >
              <img
                src={meta.src}
                alt={coin.name}
                className="w-5 h-5 object-contain"
              />
            </div>

            <div className="leading-tight">
              <p className="text-[11px] text-white/40">{coin.code}</p>
              <p className="text-sm text-white/90 font-medium">{coin.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <span
              className={`w-2 h-2 rounded-full ${positive ? "bg-cyan-400" : "bg-[#FF6B6B]"}`}
            />
            <span className={positive ? "text-cyan-300" : "text-[#FF6B6B]"}>
              {coin.change}
            </span>
          </div>
        </div>

        <div className="mt-7">
          <h3 className="text-[22px] leading-none font-semibold text-white/90">
            {coin.price}
          </h3>
          <p className="text-xs mt-2 text-white/35">{coin.usd}</p>
        </div>

        <div className="mt-4 -mx-3">
          <MiniChart type={coin.chart} tooltipText={coin.tooltip} />
        </div>

        <div className="mt-auto pt-4">
          {/* subtle divider */}
          <div className="h-px bg-white/5 mb-3" />

          {/* bottom stats */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex flex-col">
              <span className="text-white/30">Vol 24h</span>
              <span className="text-white/60 font-medium">{coin.volume}</span>
            </div>

            <div className="flex flex-col items-end">
              <span className="text-white/30">Trend</span>
              <span className={positive ? "text-cyan-300" : "text-red-400"}>
                {positive ? "Bullish" : "Bearish"}
              </span>
            </div>
          </div>

          {/* 🔥 subtle glow floor */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white/[0.02] to-transparent pointer-events-none" />
        </div>
      </div>
    </motion.div>
  );
}

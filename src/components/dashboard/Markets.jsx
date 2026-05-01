import { markets } from "../../data/mockData";
import MiniChart from "./MiniChart";

const icons = {
  BTC: "https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=026",
  ETH: "https://cryptologos.cc/logos/ethereum-eth-logo.png?v=026",
  BCH: "https://cryptologos.cc/logos/bitcoin-cash-bch-logo.png?v=026",
};

const iconStyles = {
  BTC: "bg-gradient-to-br from-[#F5B82E] to-[#D98F00]",
  ETH: "bg-gradient-to-br from-[#5B7CFA] to-[#3B5BDB]",
  BCH: "bg-gradient-to-br from-[#4ADE80] to-[#22C55E]",
};

export default function Markets() {
  return (
    <div className="rounded-[22px] p-4 bg-[#0B1220] border border-white/[0.05] shadow-[0_12px_30px_rgba(0,0,0,0.5)] h-full flex flex-col justify-between">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-sm text-white/90">Markets</h2>
        <button className="text-[10px] px-2 py-1 rounded-full bg-white/[0.05] text-white/50">
          Learn more
        </button>
      </div>

      {/* LIST */}
      <div className="space-y-2">
        {markets.map((coin, i) => {
          const positive = coin.change.includes("+");

          return (
            <div key={coin.name}>
              <div className="flex items-center gap-2 md:gap-3 py-1.5 px-2 rounded-lg transition-all duration-200 hover:bg-white/[0.04]">
                {/* ICON */}
                <div
                  className={`w-8 h-8 rounded-md flex items-center justify-center ${iconStyles[coin.code]}`}
                >
                  <img src={icons[coin.code]} className="w-4 h-4" />
                </div>

                {/* NAME (smaller on mobile) */}
                <div className="min-w-[70px] md:min-w-[90px]">
                  <p className="text-[13px] font-medium text-white">
                    {coin.name}
                  </p>
                  <p className="text-[10px] text-white/40">{coin.code}</p>
                </div>

                {/* CHART (🔥 key fix) */}
                <div className="flex-1 min-w-[80px] md:min-w-0">
                  <MiniChart type={coin.chart} />
                </div>

                {/* PRICE (smaller on mobile) */}
                <div className="text-right min-w-[70px] md:min-w-[85px]">
                  <p className="text-[13px] font-semibold text-white">
                    {coin.price}
                  </p>
                  <p
                    className={`text-[11px] ${
                      positive ? "text-cyan-300" : "text-red-400"
                    }`}
                  >
                    {coin.change}
                  </p>
                </div>
              </div>

              {i !== markets.length - 1 && (
                <div className="h-px bg-white/[0.04] ml-10 my-1" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

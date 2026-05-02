import { Clock, ChevronDown } from "lucide-react";

export default function TopSectionHeader() {
  return (
    <>
      {/* ================= DESKTOP (UNCHANGED) ================= */}
      <div
        className="
        hidden lg:block w-full
        rounded-2xl px-6 py-4
        bg-[linear-gradient(180deg,#060A14_0%,#04070D_100%)]
        border border-white/[0.05]
        shadow-[0_10px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.04)]
      "
      >
        <div className="flex items-center justify-between gap-6">
          {/* LEFT */}
          <div className="flex items-center gap-8">
            <div>
              <p className="text-white/40 text-xs mb-1 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                All Assets
              </p>

              <div className="flex items-center gap-4">
                <h2 className="text-white/70 text-lg font-semibold whitespace-nowrap">
                  My Balance
                </h2>

                <div className="flex bg-white/[0.04] border border-white/[0.06] rounded-xl p-1">
                  <button className="px-3 py-1 text-xs rounded-lg bg-white text-black font-medium">
                    24h
                  </button>
                  <button className="px-3 py-1 text-xs text-white/50 hover:text-white">
                    7d
                  </button>
                  <button className="px-3 py-1 text-xs text-white/50 hover:text-white">
                    30d
                  </button>
                </div>

                <div className="flex gap-2">
                  <button className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                    <Clock size={14} />
                  </button>
                  <button className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                    ⟳
                  </button>
                </div>
              </div>
            </div>

            <div>
              <p className="text-white/40 text-xs mb-1 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                Based on recent 24 hours
              </p>

              <div className="flex items-center gap-3">
                <h2 className="text-white/70 text-lg font-semibold whitespace-nowrap">
                  My Top Coins
                </h2>

                <span className="text-xs px-2 py-0.5 rounded-md bg-white/[0.06] text-white/60">
                  3 Assets
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.06] text-sm text-white/70">
              All Currencies <ChevronDown size={14} />
            </button>

            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.06] text-sm text-white/70">
              24h <ChevronDown size={14} />
            </button>

            <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-medium">
              + Add to watchlist
            </button>
          </div>
        </div>
      </div>

      {/* ================= MOBILE ================= */}
      <div className="lg:hidden w-full space-y-4 px-4">
        {/* BALANCE */}
        <div>
          <p className="text-white/40 text-xs mb-1 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-white/40 rounded-full" />
            All Assets
          </p>

          <h2 className="text-white text-base font-semibold mb-2">
            My Balance
          </h2>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Tabs */}
            <div className="flex bg-white/[0.05] rounded-xl p-1">
              <button className="px-3 py-1 text-xs rounded-lg bg-white text-black font-medium">
                24h
              </button>
              <button className="px-3 py-1 text-xs text-white/50">7d</button>
              <button className="px-3 py-1 text-xs text-white/50">30d</button>
            </div>

            {/* Icons */}
            <button className="p-2 rounded-lg bg-white/[0.05]">
              <Clock size={14} />
            </button>

            <button className="p-2 rounded-lg bg-white/[0.05]">⟳</button>
          </div>
        </div>

        {/* TOP COINS */}
        <div>
          <p className="text-white/40 text-xs mb-1 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-white/40 rounded-full" />
            Based on recent 24 hours
          </p>

          <div className="flex items-center gap-2">
            <h2 className="text-white text-base font-semibold">My Top Coins</h2>

            <span className="text-xs px-2 py-0.5 rounded-md bg-white/[0.06] text-white/60">
              3 Assets
            </span>
          </div>
        </div>

        {/* FILTERS + CTA */}
        <div className="flex flex-wrap gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.05] text-xs text-white/70">
            All Currencies <ChevronDown size={12} />
          </button>

          <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.05] text-xs text-white/70">
            24h <ChevronDown size={12} />
          </button>

          {/* FULL WIDTH CTA */}
          <button className="w-full mt-1 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-medium">
            + Add to watchlist
          </button>
        </div>
      </div>
    </>
  );
}

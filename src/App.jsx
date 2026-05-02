import { useState } from "react";

import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import BalanceCard from "./components/dashboard/BalanceCard";
import CoinCard from "./components/dashboard/CoinCard";
import Markets from "./components/dashboard/Markets";
import QuickSwap from "./components/dashboard/QuickSwap";
import PromoCard from "./components/dashboard/PromoCard";
import TopSectionHeader from "./components/dashboard/TopSectionHeader";
import Footer from "./components/layout/Footer";
import { coins } from "./data/mockData";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <main className="relative min-h-dvh w-full bg-[#020617] overflow-x-hidden">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 opacity-[0.035]">
        <div
          className="
            h-full w-full
            bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),
            linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)]
            bg-[size:28px_28px]
          "
        />
      </div>

      {/* Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-[-120px] left-[20%] h-[300px] w-[500px] bg-cyan-400/10 blur-[120px]" />
        <div className="absolute bottom-[-100px] right-[10%] h-[250px] w-[400px] bg-violet-500/10 blur-[120px]" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 w-full px-4 py-4 lg:px-6 lg:py-6">
        <div className="mx-auto flex w-full max-w-[1700px] items-stretch gap-6">
          <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

          {/* MAIN */}
          <section className="min-w-0 flex-1 flex flex-col">
            <Topbar setSidebarOpen={setSidebarOpen} />

            {/* IMPORTANT FIXES HERE */}
            <div className="flex-1 space-y-6 pt-[110px] lg:pt-6 pb-14 lg:pb-0">
              {/* ↑ pb-10 fixes mobile cutoff */}

              <TopSectionHeader />

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                <BalanceCard />

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-3">
                  {coins.map((coin) => (
                    <CoinCard key={coin.name} coin={coin} />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <Markets />
                <QuickSwap />
                <PromoCard />
              </div>
            </div>

            {/* Footer stays visible always */}
            <div className="pt-2 pb-4 lg:pb-0">
              <Footer />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

import { useState } from "react";

import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import BalanceCard from "./components/dashboard/BalanceCard";
import CoinCard from "./components/dashboard/CoinCard";
import Markets from "./components/dashboard/Markets";
import QuickSwap from "./components/dashboard/QuickSwap";
import PromoCard from "./components/dashboard/PromoCard";
import TopSectionHeader from "./components/dashboard/TopSectionHeader";
import { coins } from "./data/mockData";
import Footer from "./components/layout/Footer";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#020617] overflow-hidden">
      {/* 🔥 GRID BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
        <div
          className="
            w-full h-full
            bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),
                 linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)]
            bg-[size:28px_28px]
          "
        />
      </div>

      {/* 🔥 GLOBAL GLOW */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-[-120px] left-[20%] w-[500px] h-[300px] bg-cyan-400/10 blur-[120px]" />
        <div className="absolute bottom-[-100px] right-[10%] w-[400px] h-[250px] bg-violet-500/10 blur-[120px]" />
      </div>

      {/* ✅ SCALE ONLY ON DESKTOP */}
      <div className="px-4 pb-4 pt-0 md:p-6 md:scale-[0.85] md:origin-top-left md:w-[117%]">
        <div className="relative w-full max-w-[1750px] 2xl:max-w-[1850px] mx-auto flex gap-6 items-stretch">
          {/* Sidebar */}
          <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

          <section
            className="
              flex-1 space-y-4
              pt-[110px] lg:pt-0
              pb-[90px] lg:pb-0
              overflow-y-auto
            "
          >
            {/* Topbar */}
            <Topbar setSidebarOpen={setSidebarOpen} />

            <TopSectionHeader />

            {/* TOP GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch px-4 md:px-0">
              <BalanceCard />

              <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
                {coins.map((coin) => (
                  <CoinCard key={coin.name} coin={coin} />
                ))}
              </div>
            </div>

            {/* BOTTOM GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch auto-rows-fr px-4 md:px-0">
              <Markets />
              <QuickSwap />
              <PromoCard />
            </div>

            <Footer />
          </section>
        </div>
      </div>
    </main>
  );
}

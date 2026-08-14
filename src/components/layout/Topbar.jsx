import { Search, Bell, Settings, Menu } from "lucide-react";

export default function Topbar({ setSidebarOpen }) {
  return (
    <>
      {/* ================= DESKTOP (UNCHANGED) ================= */}
      <div
        className="
        hidden lg:flex w-full items-center justify-between px-6 py-4
        bg-[linear-gradient(180deg,#070B14_0%,#04070D_100%)]
        border border-white/[0.05]
        rounded-2xl
        shadow-[0_10px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.04)]
      "
      >
        {/* LEFT — 4SIGHT LOGO */}
        <div className="flex items-center">
          <img
            src="/4sight-logo.png"
            alt="4Sight Metrics"
            className="w-[140px] h-auto object-contain"
          />
        </div>

        {/* LEFT */}
        {/* <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src="/avatar.png"
              className="w-10 h-10 rounded-full object-cover border border-white/10"
            />
            <div className="absolute inset-0 rounded-full ring-1 ring-white/10" />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-[#070B14]" />
          </div>

          <div className="leading-tight">
            <p className="text-white text-sm font-medium">James Isaac</p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-white/40">JamesDev23</span>
              <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-500/90 text-white font-semibold">
                PRO
              </span>
            </div>
          </div>
        </div> */}

        {/* CENTER */}
        <div className="flex-1 flex justify-center">
          <div className="w-[420px] flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
            <Search size={16} className="text-white/40" />
            <input
              placeholder="Search here..."
              className="bg-transparent outline-none text-sm text-white placeholder:text-white/30 w-full"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3">
          <button className="relative p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
            <Bell size={16} className="text-white/70" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <button className="px-4 py-2.5 rounded-xl flex items-center gap-2 bg-white/[0.04] border border-white/[0.06] text-white/80 text-sm">
            <Settings size={16} />
            Settings
          </button>
        </div>
      </div>

      {/* ================= MOBILE (FIXED PROPERLY) ================= */}
      <div
        className="
    lg:hidden fixed top-0 left-0 right-0 z-50
    !top-0
    !mt-0
    !pt-0
    px-4 pb-4
    bg-[linear-gradient(180deg,#070B14_0%,#04070D_100%)]
    border-b border-white/[0.05]
    backdrop-blur-xl
    space-y-3
  "
      >
        {/* TOP ROW */}
        <div className="flex items-center justify-between">
          {/* LEFT */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="p-2 rounded-lg bg-white/[0.05]"
            >
              <Menu size={18} className="text-white" />
            </button>

            <img
              src="/4sight-logo.png"
              alt="4Sight Metrics"
              className="w-[115px] h-auto object-contain"
            />
          </div>
          {/* LEFT */}
          {/* <div className="flex items-center gap-3"> */}
          {/* ✅ FIX: hamburger INSIDE layout (not floating) */}
          {/* <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg bg-white/[0.05]"
            >
              <Menu size={18} className="text-white" />
            </button> */}

          {/* Avatar */}
          {/* <div className="relative">
              <img
                src="/avatar.png"
                className="w-9 h-9 rounded-full object-cover border border-white/10"
              />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-[#020617]" />
            </div> */}

          {/* Name */}
          {/* <div className="leading-tight">
              <p className="text-white text-sm font-medium">James Isaac</p>
              <span className="text-xs text-white/40">JamesDev23</span>
            </div>
          </div> */}

          {/* RIGHT */}
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-lg bg-white/[0.05]">
              <Bell size={16} className="text-white/70" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <button className="p-2 rounded-lg bg-white/[0.05]">
              <Settings size={16} className="text-white/70" />
            </button>
          </div>
        </div>

        {/* SEARCH */}
        <div className="w-full flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.06]">
          <Search size={16} className="text-white/40" />
          <input
            placeholder="Search here..."
            className="bg-transparent outline-none text-sm text-white placeholder:text-white/30 w-full"
          />
        </div>
      </div>
    </>
  );
}

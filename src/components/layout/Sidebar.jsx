import {
  LayoutDashboard,
  Wallet,
  BarChart3,
  ArrowLeftRight,
  BookOpen,
  Database,
  Receipt,
  X,
} from "lucide-react";

export default function Sidebar({ open, setOpen }) {
  const menu = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: Wallet, label: "My Coins" },
    { icon: BarChart3, label: "Markets", badge: "NEW" },
    { icon: ArrowLeftRight, label: "Trading" },
    { icon: Receipt, label: "Transactions" },
    { icon: BookOpen, label: "Academy", badge: "PRO" },
    { icon: Database, label: "API Data" },
  ];

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex lg:w-80 lg:shrink-0">
        <div className="pointer-events-none absolute left-0 top-0 h-96 w-96 bg-blue-500/10 blur-[120px]" />

        <div className="relative flex w-full flex-col justify-between rounded-[28px] border border-white/[0.06] bg-[linear-gradient(180deg,#0B1220_0%,#050814_100%)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.8)] min-h-full">
          <div>
            <div className="mb-10 flex items-center justify-between">
              <h1 className="text-xl font-semibold text-white">Crypto Link</h1>

              <div className="rounded-lg border border-white/[0.06] bg-white/[0.04] px-3 py-1.5 text-xs text-white/70">
                Default ▾
              </div>
            </div>

            <MenuItems menu={menu} />
          </div>

          <div className="text-xs text-white/35">© Crypto Link</div>
        </div>
      </aside>

      {/* MOBILE DRAWER */}
      <div
        className={`fixed inset-0 z-[9999] lg:hidden ${
          open ? "pointer-events-auto visible" : "pointer-events-none invisible"
        }`}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          className={`absolute left-0 top-0 z-[10000] flex h-dvh w-[82%] max-w-[320px] flex-col justify-between border-r border-white/[0.08] bg-[#050814] p-6 shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div>
            <div className="mb-8 flex items-center justify-between">
              <h1 className="text-lg font-semibold text-white">Crypto Link</h1>

              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 text-white/80 hover:bg-white/[0.06] hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <MenuItems menu={menu} mobile setOpen={setOpen} />
          </div>

          <div className="text-xs text-white/40">© Crypto Link</div>
        </aside>
      </div>
    </>
  );
}

function MenuItems({ menu, mobile = false, setOpen }) {
  return (
    <div className="space-y-2">
      {menu.map((item) => (
        <button
          key={item.label}
          onClick={() => mobile && setOpen?.(false)}
          className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm ${
            item.active
              ? "bg-white/[0.08] text-white"
              : "text-white/45 hover:bg-white/[0.05] hover:text-white"
          }`}
        >
          <div className="flex items-center gap-3">
            <item.icon size={18} />
            <span>{item.label}</span>
          </div>

          {item.badge && (
            <span
              className={`rounded-md px-2 py-0.5 text-[10px] text-white ${
                item.badge === "NEW" ? "bg-red-500" : "bg-blue-500"
              }`}
            >
              {item.badge}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

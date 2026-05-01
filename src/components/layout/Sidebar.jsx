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
      {/* ================= DESKTOP (UNCHANGED) ================= */}
      <div className="hidden lg:flex w-80 relative">
        <div className="absolute left-0 top-0 w-96 h-96 bg-blue-500/10 blur-[120px]" />

        <div className="relative flex flex-col justify-between w-full h-full rounded-[28px] p-6 bg-[linear-gradient(180deg,#0B1220_0%,#050814_100%)] border border-white/[0.06] border-r border-white/[0.04] shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          <div>
            <div className="flex items-center justify-between mb-10">
              <h1 className="text-white text-xl font-semibold">Crypto Link</h1>

              <div className="text-xs px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-white/70">
                Default ▾
              </div>
            </div>

            <div className="space-y-2">
              {menu.map((item) => (
                <button
                  key={item.label}
                  className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm
                  ${
                    item.active
                      ? "text-white bg-white/[0.08]"
                      : "text-white/40 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={18} />
                    {item.label}
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-md
                      ${
                        item.badge === "NEW"
                          ? "bg-red-500 text-white"
                          : "bg-blue-500 text-white"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE SIDEBAR ================= */}
      <div
        className={`lg:hidden fixed inset-0 z-50 ${
          open ? "visible" : "invisible"
        }`}
      >
        {/* BACKDROP */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* PANEL */}
        <div
          className={`absolute top-0 left-0 h-full w-[80%] max-w-[300px]
          bg-[#050814] border-r border-white/[0.08]
          p-6 flex flex-col justify-between
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-white text-lg font-semibold">Crypto Link</h1>

              <button onClick={() => setOpen(false)}>
                <X className="text-white" />
              </button>
            </div>

            <div className="space-y-2">
              {menu.map((item) => (
                <button
                  key={item.label}
                  className="flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm text-white/70 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={18} />
                    {item.label}
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-md
                      ${
                        item.badge === "NEW"
                          ? "bg-red-500 text-white"
                          : "bg-blue-500 text-white"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="text-xs text-white/40">© Crypto Link</div>
        </div>
      </div>
    </>
  );
}

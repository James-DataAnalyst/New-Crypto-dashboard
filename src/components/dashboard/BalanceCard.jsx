import { AreaChart, Area, ResponsiveContainer, Tooltip } from "recharts";
import { balanceData } from "../../data/mockData";
import { motion } from "framer-motion";

/* 🔥 INSANE HOVER DOT */
const CustomDot = ({ cx, cy }) => {
  if (cx == null || cy == null) return null;

  return (
    <g>
      {/* BIG OUTER GLOW */}
      <circle cx={cx} cy={cy} r={20} fill="#22d3ee" opacity={0.08} />

      {/* MID GLOW */}
      <circle cx={cx} cy={cy} r={12} fill="#22d3ee" opacity={0.2} />

      {/* MAIN */}
      <circle cx={cx} cy={cy} r={6.5} fill="#22d3ee" />

      {/* WHITE CORE */}
      <circle cx={cx} cy={cy} r={3} fill="#ffffff" />
    </g>
  );
};

/* 🔥 STATIC LAST DOT (INSANE) */
const LastPointDot = ({ cx, cy, index, data }) => {
  if (!data || index !== data.length - 1) return null;

  return (
    <g>
      {/* MASSIVE GLOW */}
      <circle cx={cx} cy={cy} r={24} fill="#22d3ee" opacity={0.08} />

      {/* SOFT LIGHT */}
      <circle cx={cx} cy={cy} r={16} fill="#22d3ee" opacity={0.15} />

      {/* CORE GLOW */}
      <circle cx={cx} cy={cy} r={8} fill="#22d3ee" />

      {/* WHITE CENTER */}
      <circle cx={cx} cy={cy} r={3.5} fill="#ffffff" />
    </g>
  );
};

/* 🔥 TOOLTIP */
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="bg-[#0B1220]/90 backdrop-blur-xl border border-white/10 rounded-xl px-3 py-2 text-xs text-white shadow-xl">
      <p className="text-white/40 mb-1">{label}</p>
      <p className="text-cyan-300 font-medium">value : {payload[0].value}</p>
    </div>
  );
};

export default function BalanceCard() {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="
        lg:col-span-2 relative overflow-visible
        rounded-[26px] p-6
        bg-[linear-gradient(180deg,#0A1222_0%,#050814_100%)]
        border border-white/[0.05]
        shadow-[0_20px_60px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.05)]
      "
    >
      {/* Ambient glow */}
      <div className="absolute right-[-120px] top-[-120px] w-72 h-72 bg-cyan-400/10 blur-[120px] rounded-full" />

      {/* HEADER */}
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div>
          <p className="text-white/40 text-sm">My Balance</p>

          <h2 className="text-2xl font-semibold mt-2 text-white/90">
            $164,802.43
          </h2>

          <p className="text-cyan-300/80 text-sm mt-2">
            +$3,948.23{" "}
            <span className="text-white/40">(4.95%) than last week period</span>
          </p>
        </div>

        <div className="flex gap-2 bg-white/[0.04] border border-white/[0.06] rounded-xl p-1">
          <button className="px-3 py-1 text-xs rounded-lg bg-white text-black font-medium">
            24h
          </button>
          <button className="px-3 py-1 text-xs text-white/50 hover:text-white">
            1w
          </button>
        </div>
      </div>

      {/* CHART */}
      <div className="h-[180px] relative z-10 overflow-visible">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={balanceData}
            margin={{ top: 20, right: 20, left: 0, bottom: 0 }} // ✅ FIX CLIPPING
          >
            <defs>
              {/* AREA */}
              <linearGradient id="areaMain" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.25} />
                <stop offset="60%" stopColor="#22d3ee" stopOpacity={0.08} />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>

              {/* LINE */}
              <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="85%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
            </defs>

            {/* AREA */}
            <Area
              type="monotone"
              dataKey="value"
              stroke="none"
              fill="url(#areaMain)"
              isAnimationActive={false}
            />

            {/* GLOW LINE */}
            <Area
              type="monotone"
              dataKey="value"
              stroke="#22d3ee"
              strokeWidth={7}
              fill="transparent"
              dot={false}
              activeDot={false}
              isAnimationActive={false}
              style={{
                filter: "blur(10px)",
                opacity: 0.6,
              }}
            />

            {/* MAIN LINE */}
            <Area
              type="monotone"
              dataKey="value"
              stroke="url(#lineStroke)"
              strokeWidth={2.2}
              fill="transparent"
              dot={<LastPointDot data={balanceData} />}
              activeDot={<CustomDot />}
              isAnimationActive={false}
              style={{
                filter: "drop-shadow(0 0 12px rgba(34,211,238,0.8))",
              }}
            />

            {/* TOOLTIP */}
            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                stroke: "rgba(255,255,255,0.15)",
                strokeDasharray: "4 4",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

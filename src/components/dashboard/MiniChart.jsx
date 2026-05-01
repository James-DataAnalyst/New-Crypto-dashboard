import {
  ResponsiveContainer,
  LineChart,
  Line,
  Tooltip,
  ReferenceLine,
} from "recharts";
import { miniBlue, miniRed, miniSol } from "../../data/mockData";

const chartMap = {
  blue: {
    data: miniBlue,
    color: "#21C7F3",
    glow: "rgba(33,199,243,0.85)",
    dotIndex: 7,
  },
  red: {
    data: miniRed,
    color: "#FF4D4F", // 🔥 stronger red
    glow: "rgba(255,77,79,0.95)",
    dotIndex: 6,
  },
  sol: {
    data: miniSol,
    color: "#FF6B6B",
    glow: "rgba(255,107,107,0.95)",
    dotIndex: 9,
  },
};

function GlowDot({ cx, cy, color }) {
  if (cx == null || cy == null) return null;

  return (
    <g>
      {/* outer glow */}
      <circle cx={cx} cy={cy} r={10} fill={color} opacity={0.15} />

      {/* main */}
      <circle cx={cx} cy={cy} r={5} fill={color} />

      {/* core */}
      <circle cx={cx} cy={cy} r={2.5} fill="#fff" />
    </g>
  );
}

function StaticGlowDot({ cx, cy, index, target, color }) {
  if (index !== target) return null;

  return <GlowDot cx={cx} cy={cy} color={color} />;
}

function MiniTooltip({ active, payload, tooltipText }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-md bg-[#111827]/95 border border-white/10 px-2 py-1 text-[10px] text-white/75 shadow-xl">
      {tooltipText || payload[0].payload.label || `$${payload[0].value}`}
    </div>
  );
}

export default function MiniChart({ type = "blue", tooltipText }) {
  const config = chartMap[type] || chartMap.blue;

  return (
    <ResponsiveContainer width="100%" height={92}>
      <LineChart
        data={config.data}
        margin={{ top: 14, right: 8, left: 8, bottom: 10 }}
      >
        <defs>
          <linearGradient id={`miniStroke-${type}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={config.color} />
            <stop offset="55%" stopColor={config.color} />
            <stop offset="72%" stopColor="#ffffff" />
            <stop offset="82%" stopColor="#ffffff" />
            <stop offset="100%" stopColor={config.color} />
          </linearGradient>
        </defs>

        <ReferenceLine
          y={config.data[config.dotIndex]?.value}
          stroke="rgba(255,255,255,0.07)"
          strokeDasharray="3 3"
        />

        <Line
          type="monotone"
          dataKey="value"
          stroke={config.color}
          strokeWidth={6}
          dot={false}
          activeDot={false}
          isAnimationActive={false}
          style={{
            filter: "blur(7px)",
            opacity: 0.62,
          }}
        />

        <Line
          type="monotone"
          dataKey="value"
          stroke={`url(#miniStroke-${type})`}
          strokeWidth={2}
          dot={<StaticGlowDot target={config.dotIndex} color={config.color} />}
          activeDot={<GlowDot color={config.color} />}
          isAnimationActive={false}
          style={{
            filter: `drop-shadow(0 0 7px ${config.glow})`,
          }}
        />

        <Tooltip
          content={<MiniTooltip tooltipText={tooltipText} />}
          cursor={{
            stroke: "rgba(255,255,255,0.08)",
            strokeDasharray: "3 3",
          }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

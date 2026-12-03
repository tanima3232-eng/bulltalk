export type StrategyChartKind =
  | "previous-low"
  | "vwap"
  | "opening-range"
  | "intraday-high"
  | "reversal";

type ChartDefinition = {
  price: string;
  reference: string;
  level?: { y: number; labelY: number };
  vwap?: string;
  range?: { x: number; y: number; width: number; height: number };
};

const CHARTS: Record<StrategyChartKind, ChartDefinition> = {
  "previous-low": {
    price: "M30 46 L56 66 L80 61 L106 92 L133 112 L156 106 L181 139 L205 160 L225 153 L247 130 L271 117 L295 123 L330 89",
    reference: "前日安値",
    level: { y: 166, labelY: 190 },
  },
  vwap: {
    price: "M30 173 L55 157 L80 165 L105 126 L131 113 L155 132 L180 138 L204 118 L228 92 L252 99 L277 64 L304 73 L330 42",
    reference: "VWAP",
    vwap: "M30 188 C85 176 126 158 180 145 S277 119 330 102",
  },
  "opening-range": {
    price: "M30 129 L54 106 L76 141 L99 113 L122 150 L145 115 L166 132 L190 108 L214 78 L240 66 L266 76 L293 50 L330 34",
    reference: "寄り付きレンジ",
    level: { y: 92, labelY: 188 },
    range: { x: 28, y: 92, width: 144, height: 70 },
  },
  "intraday-high": {
    price: "M30 197 L56 177 L80 182 L105 148 L130 125 L154 104 L179 121 L205 110 L232 124 L253 112 L278 82 L304 59 L330 39",
    reference: "直近高値",
    level: { y: 104, labelY: 145 },
  },
  reversal: {
    price: "M30 61 L57 79 L82 73 L108 104 L135 118 L159 107 L184 143 L208 183 L231 199 L253 174 L277 127 L304 111 L330 82",
    reference: "前日安値",
    level: { y: 140, labelY: 163 },
  },
};

export default function StrategyConceptChart({
  kind,
  id,
  title,
  description,
}: {
  kind: StrategyChartKind;
  id: string;
  title: string;
  description: string;
}) {
  const chart = CHARTS[kind];
  const leftAlignedLabel = Boolean(chart.range) || kind === "reversal";
  const titleId = `${id}-chart-title`;
  const descriptionId = `${id}-chart-description`;

  return (
    <figure className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <p aria-hidden="true" className="text-xs text-slate-500">価格</p>
      <svg
        role="img"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        viewBox="0 0 360 240"
        className="block h-auto w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id={titleId}>{title}</title>
        <desc id={descriptionId}>{description}</desc>
        <g stroke="#e8edf2" strokeWidth="1" aria-hidden="true">
          {[44, 84, 124, 164, 204].map((y) => (
            <line key={`horizontal-${y}`} x1="28" y1={y} x2="332" y2={y} />
          ))}
          {[28, 104, 180, 256, 332].map((x) => (
            <line key={`vertical-${x}`} x1={x} y1="28" x2={x} y2="212" />
          ))}
        </g>
        {chart.range && (
          <g aria-hidden="true">
            <rect
              {...chart.range}
              fill="#B89B57"
              fillOpacity="0.12"
              stroke="#B89B57"
              strokeOpacity="0.4"
            />
            <line x1="28" y1="162" x2="332" y2="162" stroke="#B89B57" strokeOpacity="0.5" strokeDasharray="6 6" />
          </g>
        )}
        {chart.level && (
          <line
            x1="28"
            y1={chart.level.y}
            x2="332"
            y2={chart.level.y}
            stroke="#B89B57"
            strokeWidth="2"
            strokeDasharray="7 6"
          />
        )}
        {chart.vwap && (
          <path d={chart.vwap} fill="none" stroke="#55748f" strokeWidth="2.5" strokeLinecap="round" />
        )}
        <path
          d={chart.price}
          fill="none"
          stroke="var(--brand-navy)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x={leftAlignedLabel ? 28 : 332}
          y={chart.vwap ? 129 : chart.level?.labelY}
          textAnchor={leftAlignedLabel ? "start" : "end"}
          fill={chart.vwap ? "#55748f" : "#8B7038"}
          fontSize="18"
          fontWeight="600"
          fontFamily="sans-serif"
        >
          {chart.reference}
        </text>
      </svg>
      <p aria-hidden="true" className="-mt-3 text-right text-xs text-slate-500">時間</p>
      <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 sm:text-sm" aria-label="グラフの凡例">
        <li className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="inline-block w-7 border-t-[3px] border-navy" />
          株価
        </li>
        <li className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`inline-block w-7 border-t-2 ${chart.vwap ? "border-[#55748f]" : "border-dashed border-[#B89B57]"}`}
          />
          {chart.reference}
        </li>
      </ul>
      <figcaption className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500">
        <p>戦略の概念を示した模式図</p>
        <p className="mt-1">実際の株価や将来の値動きを示すものではありません。</p>
      </figcaption>
    </figure>
  );
}

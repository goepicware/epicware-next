const LEGEND_ITEMS = [
  { color: "#1E9E6B", label: "Top 3" },
  { color: "#F2C230", label: "4–10" },
  { color: "#F07F2E", label: "11–20" },
  { color: "#C8321D", label: "20+" },
];

export default function HeatmapLegend() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {LEGEND_ITEMS.map((item) => (
        <div key={item.label} className="flex items-center gap-1.5">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-[11px] text-white/50 font-medium">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

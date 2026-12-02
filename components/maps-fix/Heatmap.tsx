const GRID_SIZE = 7;
const CENTER = 3;

const BEFORE_COLOR = { near: "#F2C230", mid: "#F07F2E", far: "#C8321D" };
const DAY30_COLOR = { near: "#1E9E6B", mid: "#F2C230", far: "#F07F2E" };

function colorFor(row: number, col: number, variant: "before" | "day30"): string {
  const distance = Math.max(Math.abs(row - CENTER), Math.abs(col - CENTER));
  const palette = variant === "before" ? BEFORE_COLOR : DAY30_COLOR;
  if (distance <= 1) return palette.near;
  if (distance === 2) return palette.mid;
  return palette.far;
}

interface HeatmapProps {
  variant: "before" | "day30";
}

/** Illustrative 7x7 map-scan grid. Decorative — see the visually-hidden
 * description rendered alongside it in Hero.tsx for the accessible summary. */
export default function Heatmap({ variant }: HeatmapProps) {
  const cells = Array.from({ length: GRID_SIZE }, (_, row) =>
    Array.from({ length: GRID_SIZE }, (_, col) => colorFor(row, col, variant))
  );

  return (
    <div
      aria-hidden="true"
      className="grid gap-[3px]"
      style={{ aspectRatio: "1", gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
    >
      {cells.flat().map((color, i) => (
        <div
          key={i}
          className="rounded-full"
          style={{ backgroundColor: color, aspectRatio: "1" }}
        />
      ))}
    </div>
  );
}

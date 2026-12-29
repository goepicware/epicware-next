import { ADDON_GROUPS, type AddOnTile } from "@/lib/pricing-plans";

function Tile({ tile }: { tile: AddOnTile }) {
  return (
    <div className="flex flex-col gap-2 rounded-[20px] border border-border/60 bg-card p-6">
      <h4 className="font-display font-semibold text-[19px]">{tile.name}</h4>
      <div className="font-display font-semibold text-2xl">
        {tile.status === "coming-soon" ? (
          <span className="text-muted-foreground text-lg">Coming soon</span>
        ) : (
          <>
            {tile.price} <small className="font-sans font-medium text-sm text-muted-foreground">{tile.period}</small>
          </>
        )}
      </div>
      <p className="text-[15px] leading-relaxed text-muted-foreground">{tile.body}</p>
      {(tile.includes || tile.includesNew) && (
        <ul className="mt-1 text-[15px] leading-snug">
          {tile.includes?.map((line) => (
            <li key={line} className="border-t border-border/60 py-[9px]">
              {line}
            </li>
          ))}
          {tile.includesNew?.map((line) => (
            <li key={line} className="border-t border-border/60 py-[9px] font-semibold">
              {line}
            </li>
          ))}
        </ul>
      )}
      {tile.footer && <p className="mt-auto pt-3 text-sm font-semibold text-[#532B50]">{tile.footer}</p>}
    </div>
  );
}

export default function AddOns() {
  return (
    <div className="rounded-[28px] bg-[#F6F1F5] px-6 py-11 lg:px-10 lg:py-16">
      <h2 className="font-display font-bold text-[clamp(1.75rem,4vw,2.75rem)] leading-tight tracking-tight mb-10">
        Add what you need.
      </h2>

      <div className="flex flex-col gap-10">
        {ADDON_GROUPS.map((group, i) => (
          <div
            key={group.key}
            className={`flex flex-wrap gap-6 lg:gap-10 ${i > 0 ? "border-t border-[#DDD2DB] pt-10" : ""}`}
          >
            <div className="flex-1 min-w-[220px] max-w-[280px]">
              <h3 className="font-display font-semibold text-2xl text-[#532B50]">{group.heading}</h3>
              {group.note && <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{group.note}</p>}
            </div>
            <div className="flex-[999] min-w-0 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {group.tiles.map((tile) => (
                <Tile key={tile.name} tile={tile} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import type { ReactNode } from "react";

// Shared browser-chrome frame — traffic-light dots + an address-bar label —
// reused by every section that needs to show "this is a captured screen"
// (Proof, Pain) instead of each inventing its own device mockup.
export default function DeviceFrame({
  barText,
  children,
  className = "",
}: {
  barText: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border border-[#E3DDCF] bg-white overflow-hidden shadow-sm ${className}`}>
      <div className="flex items-center gap-1.5 px-4 py-3 bg-[#F6F3EC] border-b border-[#E3DDCF]">
        <span className="w-2.5 h-2.5 rounded-full bg-[#E3DDCF]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#E3DDCF]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#E3DDCF]" />
        <span className="ml-3 text-[11px] font-semibold text-[#9CA3AF] truncate">{barText}</span>
      </div>
      {children}
    </div>
  );
}

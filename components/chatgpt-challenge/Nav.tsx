import Link from "next/link";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-[#F6F3EC]/90 backdrop-blur-md border-b border-[#E3DDCF]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-display font-bold text-lg text-[#111827]">
          Epicware
        </Link>
        <Link
          href="#apply"
          className="inline-flex items-center justify-center h-11 px-5 rounded-full bg-[#111827] text-white text-sm font-bold hover:bg-[#1f2937] transition-colors duration-200"
        >
          Apply to qualify
        </Link>
      </div>
    </header>
  );
}

import Link from "next/link";
import Image from "next/image";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-[#F6F3EC]/90 backdrop-blur-md border-b border-[#E3DDCF]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src="/assets/epicware-logo-wide.png"
            alt="Epicware, AI-powered digital marketing agency in Singapore"
            width={140}
            height={36}
            className="h-8 w-auto"
            priority
          />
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

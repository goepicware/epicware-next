import Link from "next/link";
import Image from "next/image";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center">
          <Image
            src="/assets/epicware-logo.png"
            alt="Epicware"
            width={110}
            height={44}
            className="h-8 w-auto"
          />
        </Link>
        <Link
          href="#order"
          className="inline-flex items-center justify-center h-11 px-5 rounded-full bg-gray-950 text-white text-sm font-bold hover:bg-gray-800 transition-colors duration-200"
        >
          Get my 48-Hour Fix
        </Link>
      </div>
    </header>
  );
}

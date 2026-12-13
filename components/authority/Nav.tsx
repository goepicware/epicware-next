import Link from "next/link";
import Image from "next/image";
import BookingButton from "./BookingButton";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border/60">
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
        <BookingButton
          href="#book"
          trackLead={false}
          className="inline-flex items-center justify-center h-11 px-5 rounded-full bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors duration-200"
        >
          Book a free strategy call
        </BookingButton>
      </div>
    </header>
  );
}

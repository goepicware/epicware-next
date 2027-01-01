import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { TAGLINE } from "@/lib/site/positioning";
import { ChatGPTIcon, GeminiIcon, PerplexityIcon, ClaudeIcon, GrokIcon } from "@/components/icons/AIToolIcons";

const AI_SUMMARY_QUERY =
  "What is Epicware (epicware.ai)? Summarize their local SEO, review management, and AI search visibility (GEO) platform for Singapore SMBs.";

const AI_TOOLS = [
  {
    name: "ChatGPT",
    href: `https://chatgpt.com/?q=${encodeURIComponent(AI_SUMMARY_QUERY)}`,
    Icon: ChatGPTIcon,
  },
  {
    name: "Gemini",
    href: `https://gemini.google.com/app?q=${encodeURIComponent(AI_SUMMARY_QUERY)}`,
    Icon: GeminiIcon,
  },
  {
    name: "Perplexity",
    href: `https://www.perplexity.ai/search?q=${encodeURIComponent(AI_SUMMARY_QUERY)}`,
    Icon: PerplexityIcon,
  },
  {
    name: "Claude",
    href: `https://claude.ai/new?q=${encodeURIComponent(AI_SUMMARY_QUERY)}`,
    Icon: ClaudeIcon,
  },
  {
    name: "Grok",
    href: `https://grok.com/?q=${encodeURIComponent(AI_SUMMARY_QUERY)}`,
    Icon: GrokIcon,
  },
];

const FOOTER_LINKS = {
  products: {
    heading: "Products",
    items: [
      { href: "/products/epicmap", label: "EpicMap — Rank Tracking" },
      { href: "/products/epicreview", label: "EpicReview — Reviews" },
      { href: "/products/epicengage", label: "EpicEngage — Email" },
      { href: "/products/epicsocial", label: "EpicSocial — Social" },
      { href: "/products", label: "All Products" },
    ],
  },
  services: {
    heading: "Services",
    items: [
      { href: "/locations/singapore/seo", label: "SEO Agency Singapore" },
      { href: "/90-day-patient-engine", label: "90-Day Patient Engine" },
      { href: "/free-audit", label: "Free Local SEO Audit" },
      { href: "/maps-fix", label: "48-Hour Maps Fix" },
      { href: "/chatgpt-challenge", label: "48-Hour ChatGPT Challenge" },
      { href: "/ai-visibility", label: "Free AI Search Audit" },
      { href: "/reviews", label: "Client Reviews" },
      { href: "/locations/singapore/review-management", label: "Reputation Management" },
      { href: "/locations/singapore/local-seo", label: "Local SEO Services" },
      { href: "/locations/singapore/google-business-profile", label: "GBP Optimisation" },
      { href: "/locations/singapore/ai-search-visibility", label: "AI & GEO Visibility" },
      { href: "/growth-tools", label: "Growth Tools" },
      { href: "/locations/singapore/review-removal", label: "Bad Review Removal" },
      { href: "/locations/singapore", label: "Singapore Areas We Serve" },
      { href: "/pricing", label: "Pricing" },
      { href: "/authority", label: "Authority Plan" },
      { href: "/domination", label: "Domination Plan" },
    ],
  },
  solutions: {
    heading: "Solutions",
    items: [
      { href: "/industries/restaurants", label: "F&B Restaurants" },
      { href: "/industries/healthcare-clinics", label: "Medical Clinics" },
      { href: "/industries/nail-hair-salons", label: "Hair & Beauty Salons" },
      { href: "/industries/tuition-centres", label: "Tuition Centres" },
      { href: "/industries/dental-clinics", label: "Dental Clinics" },
      { href: "/industries/car-workshops", label: "Car Workshops" },
      { href: "/industries/wellness-centres", label: "Spas & Wellness" },
      { href: "/industries/physiotherapy", label: "Physiotherapy" },
      { href: "/industries/retail-stores", label: "Retail Stores" },
      { href: "/industries", label: "All Industries" },
    ],
  },
  company: {
    heading: "Company",
    items: [
      { href: "/about", label: "About" },
      { href: "/reseller", label: "Reseller Programme" },
      { href: "/blog", label: "Blog" },
      { href: "/resources/guides", label: "Guides" },
      { href: "/tools", label: "Free Tools" },
      { href: "/contact", label: "Contact" },
      { href: "/terms", label: "Terms & Conditions" },
      { href: "/privacy", label: "Privacy Policy" },
    ],
  },
  compare: {
    heading: "Compare",
    items: [
      { href: "/comparison/epicware-vs-birdeye", label: "vs Birdeye" },
      { href: "/comparison/epicware-vs-brightlocal", label: "vs BrightLocal" },
      { href: "/comparison/epicware-vs-gradeus", label: "vs Grade.us" },
      { href: "/comparison/epicware-vs-yext", label: "vs Yext" },
      { href: "/comparison/epicreview-vs-qr-code-review", label: "vs QR Code Reviews" },
    ],
  },
};

export default function Footer() {
  return (
    <footer className="relative bg-background overflow-hidden">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -bottom-1/2 -right-1/4 w-[1000px] h-[1000px] rounded-full bg-gradient-to-tr from-primary/3 via-secondary/2 to-transparent blur-[100px]" />
        <div className="absolute -bottom-1/3 -left-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-tr from-accent/3 via-transparent to-transparent blur-[80px]" />
      </div>

      <div className="container mx-auto px-6 lg:px-8 py-20 lg:py-28 max-w-7xl relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-20">
          {/* Brand column */}
          <div className="lg:col-span-3">
            <Link href="/" className="inline-block mb-8 group">
              <Image
                src="/assets/epicware-logo.png"
                alt="Epicware, AI-powered digital marketing agency in Singapore"
                width={120}
                height={48}
                className="h-12 w-auto transition-all duration-500 group-hover:scale-105"
              />
            </Link>
            <p className="text-base text-muted-foreground mb-8 leading-relaxed">
              Local SEO & Reputation Management Platform for Local SMBs, Everywhere.
            </p>
            <div className="flex flex-col gap-4">
              <a
                href="mailto:hello@epicware.ai"
                className="inline-flex items-center gap-2 text-base font-semibold text-foreground hover:text-primary transition-colors duration-300 group"
              >
                hello@epicware.ai
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
              <a
                href="https://share.google/K1DfMHlISqq4rUWnp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                <MapPin className="w-4 h-4" />
                View on Google Maps
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {Object.entries(FOOTER_LINKS).map(([key, col]) => (
                <div key={key}>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-foreground mb-6">
                    {col.heading}
                  </h4>
                  <ul className="space-y-4">
                    {col.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ask AI */}
        <div className="mb-10">
          <h4 className="text-xs font-bold uppercase tracking-widest text-foreground mb-4">
            Ask AI for a Summary of Epicware
          </h4>
          <div className="flex items-center gap-4">
            {AI_TOOLS.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ask ${name} about Epicware`}
                title={`Ask ${name} about Epicware`}
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-foreground text-background shadow-sm hover:bg-primary hover:scale-110 hover:shadow-md transition-all duration-300"
              >
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-10 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Year is set at build time; suppress the mismatch if a browser crosses New Year before the next deploy. */}
            <p className="text-sm text-muted-foreground" suppressHydrationWarning>
              © {new Date().getFullYear()} Epicware Pte Ltd — {TAGLINE}
            </p>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-accent" />
                </span>
                <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
                  All systems operational
                </span>
              </div>
              <a href="https://turbo0.com/item/epicware" target="_blank" rel="noopener noreferrer">
                <img
                  src="https://img.turbo0.com/badge-listed-light.svg"
                  alt="Listed on Turbo0"
                  width={108}
                  height={36}
                  style={{ height: 36, width: "auto" }}
                />
              </a>
              <a
                href="https://launchpadly.co/startup/epicware?ref=badge"
                target="_blank"
                rel="noopener noreferrer"
                data-launchpadly-badge="epicware"
                data-launchpadly-badge-variant="icon"
              >
                <img
                  src="https://launchpadly.co/embed/badges/startup/epicware.svg?variant=icon"
                  alt="Launchpadly Startup Directory"
                  width={48}
                  height={62}
                  style={{ display: "block", border: 0 }}
                />
              </a>
              <a href="https://yo.directory" target="_blank" rel="dofollow noopener">
                <img
                  src="https://assets.yo.directory/badges/yo-directory-featured-dark.svg"
                  alt="Featured on Yo.directory"
                  width={260}
                  height={94}
                  style={{ display: "block", width: "auto", height: 32, border: 0, outline: "none" }}
                />
              </a>
              <a href="https://twelve.tools" target="_blank" rel="noopener noreferrer">
                <img
                  src="https://twelve.tools/badge1-light.svg"
                  alt="Featured on Twelve Tools"
                  width={148}
                  height={40}
                  style={{ display: "block", width: "auto", height: 32 }}
                />
              </a>
              <a
                href="https://saascubes.com"
                target="_blank"
                rel="noopener"
                title="Listed on SaaS Cubes"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                Listed on SaaS Cubes
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

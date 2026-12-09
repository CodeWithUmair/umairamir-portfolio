// components/sections/Hero.tsx
import Link from "next/link";
import { Mascot } from "@/components/shared/Mascot";
import { Marquee } from "@/components/shared/Marquee";
import { StuckPicker, type StuckOption } from "@/components/sections/StuckPicker";
import { caseStudies } from "@/lib/data/caseStudies";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;
// Swap this line to change the headline. The full name and role live in the intro below, the page title and the JSON-LD.
const HEADLINE = "Hand me the hard part of your product.";
const STRIP = ["AI agents", "RAG pipelines", "RWA tokenization", "Smart contracts", "Medical CRMs", "Dispatch software"];

// Each chip is a situation a visitor might be in, mapped to the case study that solved it.
const STUCK: [string, string][] = [
  ["Radio calls", "towintel"],
  ["Email chains", "lightnx-defence"],
  ["Paperwork", "medical"],
  ["Billing", "imdivinity"],
  ["Locked assets", "rwa"],
];
const stuckOptions: StuckOption[] = STUCK.map(([label, slug]) => ({
  label,
  slug,
  title: caseStudies.find((c) => c.slug === slug)?.title ?? label,
}));

export function Hero() {
  return (
    <header id="top" className="flex min-h-[calc(100svh-84px)] flex-col overflow-hidden">
      <div
        className="wrap grid flex-1 grid-cols-1 items-end gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16"
        style={{ paddingTop: "clamp(32px,4vw,64px)", paddingBottom: 0 }}
      >
        <div className="min-w-0 self-center" style={{ paddingBottom: "clamp(32px,5vw,88px)" }}>
          <h1 className="m-0 max-w-[13ch] font-heading font-extrabold text-[clamp(44px,min(8.6vw,9.5svh),92px)] leading-[0.96] tracking-[-0.04em]">
            {HEADLINE.split(" ").map((w, i) => (
              <span key={i}>
                {i > 0 && " "}
                <span className="blur-in" style={delay(0.1 + i * 0.07)}>
                  {w}
                </span>
              </span>
            ))}
          </h1>

          <p className="blur-in mt-5 max-w-[52ch] text-[19px] leading-[1.55] text-foreground/84" style={{ ...delay(0.7), display: "block" }}>
            I&apos;m Umair Amir, a full-stack and AI engineer in Karachi. For four
            years I&apos;ve built AI agents, RAG pipelines and token platforms on
            Ethereum, BNB Chain and Algorand for teams in the UK, UAE, US and
            Europe.
          </p>

          <div className="blur-in mt-6 flex flex-wrap gap-3.5" style={{ ...delay(0.85), display: "flex" }}>
            <Link href="/#contact" className="btn btn-primary text-[16px]" style={{ padding: "14px 28px" }}>
              Tell me what&apos;s stuck
            </Link>
            <Link href="/case-studies" className="btn btn-secondary text-[16px]" style={{ padding: "14px 28px" }}>
              See what I solved
            </Link>
          </div>

          <StuckPicker options={stuckOptions} />
        </div>

        <div className="mascot-pop mx-auto -mb-6 w-[min(78vw,440px)] lg:-mb-10 lg:w-full lg:max-w-[500px] lg:justify-self-end">
          <Mascot className="block h-auto w-full" />
        </div>
      </div>

      <div className="relative border-y-2 border-foreground bg-foreground py-4">
        <Marquee items={STRIP} tone="ink" durationSec={36} />
      </div>
    </header>
  );
}

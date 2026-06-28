import Image from "next/image"
import { ArrowRight, Nfc } from "lucide-react"

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/60 pt-28 md:pt-36"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 md:grid-cols-2 md:px-8 md:pb-28">
        <div className="flex flex-col items-start">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wide text-primary">
            <Nfc className="h-3.5 w-3.5" />
            NFC-POWERED ARTIST TAGS
          </span>

          <h1 className="text-balance font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">
            From one tap to a{" "}
            <span className="text-primary">lifelong connection.</span>
          </h1>

          <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            2UNE TAGS turn a single tap into your entire world. One touch links
            fans straight to your music, drops, and socials—no apps, no
            scanning, no friction.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#shop"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Get Your Tag
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#artists"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Meet the Artists
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8">
            <div>
              <p className="font-serif text-3xl text-primary">12k+</p>
              <p className="text-sm text-muted-foreground">Tags activated</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="font-serif text-3xl text-primary">1 tap</p>
              <p className="text-sm text-muted-foreground">To connect</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="font-serif text-3xl text-primary">∞</p>
              <p className="text-sm text-muted-foreground">Reprogrammable</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-full bg-primary/15 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl border border-primary/30">
            <Image
              src="/images/hero-tag.png"
              alt="A premium black and gold 2UNE NFC tag pendant"
              width={720}
              height={720}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}

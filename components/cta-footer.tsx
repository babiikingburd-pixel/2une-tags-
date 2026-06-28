import { ArrowRight } from "lucide-react"

const footerLinks = {
  Product: ["Shop", "How it works", "Pricing", "For labels"],
  Company: ["About", "Artists", "Careers", "Press"],
  Support: ["Help center", "Activate a tag", "Contact", "Returns"],
}

export function CtaFooter() {
  return (
    <section id="contact">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-card px-7 py-16 text-center md:px-16 md:py-20">
          <div className="absolute inset-x-0 top-0 -z-0 mx-auto h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-balance font-serif text-4xl leading-tight tracking-tight md:text-6xl">
              From one tap to a lifelong connection.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Join the artists turning every interaction into a forever fan. Get
              your 2UNE tag today.
            </p>
            <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <label htmlFor="cta-email" className="sr-only">
                Email address
              </label>
              <input
                id="cta-email"
                type="email"
                required
                placeholder="you@email.com"
                className="w-full rounded-full border border-border bg-background px-5 py-3.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Get Your Tag
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <a href="#top" className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-primary text-primary">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                </span>
                <span className="text-lg font-semibold tracking-tight">
                  2UNE<span className="text-primary"> TAGS</span>
                </span>
              </a>
              <p className="mt-4 max-w-xs text-pretty leading-relaxed text-muted-foreground">
                Tap-to-connect NFC tags for musicians and artists. Own your
                audience, one tap at a time.
              </p>
            </div>

            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <p className="mb-4 text-sm font-semibold">{title}</p>
                <ul className="flex flex-col gap-3">
                  {links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-sm text-muted-foreground md:flex-row">
            <p>© {new Date().getFullYear()} 2UNE TAGS. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="transition-colors hover:text-primary">
                Privacy
              </a>
              <a href="#" className="transition-colors hover:text-primary">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
}

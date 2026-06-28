import { Smartphone, Sparkles, Users, Repeat } from "lucide-react"

const steps = [
  {
    icon: Smartphone,
    step: "01",
    title: "Tap the tag",
    desc: "A fan taps their phone to your 2UNE tag. No app, no QR code, no setup—it just works.",
  },
  {
    icon: Sparkles,
    step: "02",
    title: "Your world opens",
    desc: "Instantly launch your music, latest drop, tour dates, or any link you choose in real time.",
  },
  {
    icon: Users,
    step: "03",
    title: "They become a fan",
    desc: "Capture the moment—followers, streams, and signups flow straight from a single touch.",
  },
  {
    icon: Repeat,
    step: "04",
    title: "Reprogram anytime",
    desc: "Switch your destination whenever you drop something new. One tag, endless connections.",
  },
]

export function Storyboard() {
  return (
    <section
      id="storyboard"
      className="border-b border-border/60 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-medium tracking-widest text-primary">
            HOW IT WORKS
          </p>
          <h2 className="text-balance font-serif text-4xl leading-tight tracking-tight md:text-5xl">
            The 2UNE storyboard
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            From one tap to a lifelong connection—here&apos;s the journey every
            fan takes.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.step}
              className="group relative flex flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/50"
            >
              <span className="mb-6 font-mono text-sm text-primary">
                {s.step}
              </span>
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="mb-2 text-xl font-semibold">{s.title}</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

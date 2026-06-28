import Image from "next/image"
import { Check } from "lucide-react"

const products = [
  {
    name: "The Starter Tag",
    price: "$29",
    desc: "Your first tap-to-connect tag. Perfect for emerging artists.",
    features: ["1 reprogrammable NFC tag", "Link to any URL", "Basic tap analytics"],
    featured: false,
  },
  {
    name: "The Artist Tag",
    price: "$59",
    desc: "Our most popular tag with a custom profile and full insights.",
    features: [
      "Premium matte-black & gold tag",
      "Custom 2UNE artist profile",
      "Advanced fan analytics",
      "Unlimited link changes",
    ],
    featured: true,
  },
  {
    name: "The Label Pack",
    price: "$199",
    desc: "Five tags for your whole roster, with team management.",
    features: ["5 premium tags", "Team dashboard", "Bulk programming", "Priority support"],
    featured: false,
  },
]

export function Shop() {
  return (
    <section id="shop" className="border-b border-border/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 grid items-end gap-8 md:grid-cols-2">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-medium tracking-widest text-primary">
              SHOP
            </p>
            <h2 className="text-balance font-serif text-4xl leading-tight tracking-tight md:text-5xl">
              Pick your tag. Own the moment.
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Every tag is reprogrammable for life. Buy once, connect forever.
            </p>
          </div>
          <div className="relative hidden overflow-hidden rounded-2xl border border-border md:block">
            <Image
              src="/images/product-card.png"
              alt="A hand tapping a phone to a 2UNE NFC tag"
              width={640}
              height={360}
              className="h-56 w-full object-cover"
            />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {products.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-2xl border p-7 ${
                p.featured
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card"
              }`}
            >
              {p.featured && (
                <span className="mb-4 inline-flex w-fit rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  MOST POPULAR
                </span>
              )}
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {p.desc}
              </p>
              <p className="mt-6 font-serif text-5xl text-foreground">
                {p.price}
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-8 rounded-full px-5 py-3 text-center text-sm font-semibold transition-opacity hover:opacity-90 ${
                  p.featured
                    ? "bg-primary text-primary-foreground"
                    : "border border-border text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                Get this tag
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

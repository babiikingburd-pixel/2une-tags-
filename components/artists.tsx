import Image from "next/image"

const artists = [
  {
    name: "KAIRO",
    genre: "Hip-Hop",
    image: "/images/artist-1.png",
    quote: "My tag turned every show into a follower magnet.",
  },
  {
    name: "NOVA RAE",
    genre: "R&B / Soul",
    image: "/images/artist-2.png",
    quote: "One tap and fans land right on my new single.",
  },
]

export function Artists() {
  return (
    <section id="artists" className="border-b border-border/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-medium tracking-widest text-primary">
            FEATURED ARTISTS
          </p>
          <h2 className="text-balance font-serif text-4xl leading-tight tracking-tight md:text-5xl">
            Built for the people who make the sound.
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Independent artists use 2UNE to own their audience—directly, with no
            algorithm in between.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {artists.map((a) => (
            <div
              key={a.name}
              className="group relative overflow-hidden rounded-2xl border border-border"
            >
              <Image
                src={a.image || "/placeholder.svg"}
                alt={`Portrait of the artist ${a.name}`}
                width={720}
                height={540}
                className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-96"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="text-sm font-medium tracking-widest text-primary">
                  {a.genre.toUpperCase()}
                </p>
                <h3 className="mt-1 font-serif text-3xl">{a.name}</h3>
                <p className="mt-2 max-w-sm text-pretty leading-relaxed text-muted-foreground">
                  &ldquo;{a.quote}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

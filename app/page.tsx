import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Storyboard } from "@/components/storyboard"
import { Shop } from "@/components/shop"
import { Artists } from "@/components/artists"
import { CtaFooter } from "@/components/cta-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <Storyboard />
      <Shop />
      <Artists />
      <CtaFooter />
    </main>
  )
}

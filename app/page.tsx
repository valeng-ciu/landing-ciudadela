import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { OmnichannelOrbit } from "@/components/omnichannel-orbit"
import { FeaturesSection } from "@/components/features-section"
import { CtaSection } from "@/components/cta-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Omnichannel Command Center */}
      <OmnichannelOrbit />

      {/* Features: Incidencias + Despacho */}
      <FeaturesSection />

      {/* CTA Section */}
      <CtaSection />
    </main>
  )
}

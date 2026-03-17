import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { BrandLogos } from "@/components/brand-logos"
import { Categories } from "@/components/categories"
import { B2BTrust } from "@/components/b2b-trust"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <BrandLogos />
        <Categories />
        <B2BTrust />
      </main>
      <Footer />
    </div>
  )
}

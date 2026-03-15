import Hero from "@/components/Hero"
import CompanyIntro from "@/components/CompanyIntro"
import PortfolioPreview from "@/components/PortfolioPreview"
import ConnectSection from "@/components/ConnectSection"

export default function Home() {
  return (
    <main>
      <Hero />
      <CompanyIntro />
      <PortfolioPreview />
      <ConnectSection />
    </main>
  )
}

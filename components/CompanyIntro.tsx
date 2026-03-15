import { Button } from "@/components/ui/button"

export default function CompanyIntro() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img
              src="/architect-portrait.jpg"
              alt="Architect Portrait"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>

          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal">
              Hi! We are a Top-Tier, Full Service Architectural Design Co. located in Winnipeg, MB
            </h2>

            <p className="text-charcoal/80 leading-relaxed">
              Driven by a commitment to excellence & a dedication to client satisfaction, Atelier Verte Inc. is your
              trusted partner in designing architectural spaces that inspire & endure. Explore our portfolio, discover
              how we can transform your vision into reality.
            </p>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-bold text-charcoal">
                Dream it. Design it. Build it. Live it. Love it.
              </h3>

              
              
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

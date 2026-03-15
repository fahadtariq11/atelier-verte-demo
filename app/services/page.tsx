"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

const services = [
  {
    title: "Discovery",
    description:
      "We begin every project with deep listening and understanding. Through collaborative workshops, we explore your vision, values, and relationship with the environment.",
    details: [
      "Initial consultation and needs assessment",
      "Site analysis and environmental study",
      "Vision workshops and goal setting",
      "Budget and timeline planning",
      "Sustainability objectives definition",
    ],
  },
  {
    title: "Design Development",
    description:
      "Our design process integrates innovative solutions with sustainable practices, creating spaces that are both beautiful and environmentally responsible.",
    details: [
      "Conceptual design and space planning",
      "Sustainable material research and selection",
      "3D modeling and visualization",
      "Energy efficiency optimization",
      "Biophilic design integration",
    ],
  },
  {
    title: "Implementation",
    description:
      "We manage every aspect of construction with certified green builders, ensuring quality craftsmanship and minimal environmental impact.",
    details: [
      "Construction documentation and permits",
      "Contractor selection and management",
      "Quality control and site supervision",
      "Sustainable construction practices",
      "Timeline and budget management",
    ],
  },
  {
    title: "Finishing Touches",
    description:
      "The final phase focuses on the details that make your space truly exceptional, from custom elements to performance optimization.",
    details: [
      "Interior styling and furnishing",
      "Custom millwork and fixtures",
      "Landscape integration",
      "System commissioning and training",
      "Post-occupancy support and optimization",
    ],
  },
]

export default function Services() {
  const [expandedService, setExpandedService] = useState<number | null>(null)

  const toggleService = (index: number) => {
    setExpandedService(expandedService === index ? null : index)
  }

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/services-hero.jpg"
            alt="Interior design services showcase"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="container-custom text-center relative z-10">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 text-white">Welcome to our design journey</h1>
          <p className="text-xl max-w-3xl mx-auto text-white/90">
            From initial concept to final construction, we provide comprehensive architectural services that bring your
            vision to life sustainably.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-8">Let's Work Together</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                At Atelier Verte, we don't just create beautiful spaces—we bring them to life. From the initial design
                concept to the final finishing touches, our full-service approach means you can trust us with every
                detail. With in-house expertise and strong relationships with trusted sub-trades and suppliers, we
                manage every aspect of your project from start to finish—seamlessly, efficiently, and with exceptional
                attention to quality.
              </p>

              <div className="space-y-4">
                {services.map((service, index) => (
                  <div key={index} className="border border-sage/20 rounded-lg bg-white shadow-sm">
                    <button
                      onClick={() => toggleService(index)}
                      className="w-full flex items-center justify-between p-6 text-left hover:bg-sage/5 transition-colors"
                    >
                      <h3 className="font-semibold text-lg text-charcoal">{service.title}</h3>
                      <ChevronDown
                        className={`w-5 h-5 text-sage transition-transform ${
                          expandedService === index ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {expandedService === index && (
                      <div className="px-6 pb-6 border-t border-sage/10">
                        <p className="text-muted-foreground mb-4 mt-4 leading-relaxed">{service.description}</p>
                        <ul className="space-y-2">
                          {service.details.map((detail, detailIndex) => (
                            <li key={detailIndex} className="flex items-start">
                              <span className="w-2 h-2 bg-sage rounded-full mt-2 mr-3 flex-shrink-0" />
                              <span className="text-muted-foreground">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:pl-8">
              <div className="bg-white rounded-lg p-8 shadow-sm border border-sage/10 mb-8">
                <h3 className="font-serif text-2xl font-bold text-charcoal mb-4">Ready to Start Your Project?</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Schedule a consultation to discuss your architectural needs and discover how we can bring your vision
                  to life sustainably.
                </p>
                <Button size="lg" className="w-full bg-sage hover:bg-sage-dark text-white">
                  Contact Us
                </Button>
              </div>

              <div className="bg-sage/10 rounded-lg p-8">
                <div className="text-center">
                  <svg className="w-8 h-8 text-sage mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                  </svg>
                  <p className="text-charcoal italic mb-4 leading-relaxed">
                    "Kristin is amazing at her job! She designed our mudroom and it was everything we could have ever
                    imagined and more. She definitely takes away all the stress that comes with home renovations and we
                    can't wait to do our next project with her! I love her ideas!"
                  </p>
                  <div className="text-sm text-sage-dark font-medium">— Happy Client</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

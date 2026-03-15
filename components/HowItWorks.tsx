export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Discovery & Vision",
      description:
        "We begin with deep listening - understanding your needs, values, and vision for the space. Through collaborative workshops, we explore your relationship with the environment and define sustainability goals.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      ),
    },
    {
      number: "02",
      title: "Sustainable Design",
      description:
        "Our team develops innovative design solutions that integrate passive energy strategies, sustainable materials, and biophilic elements. Every decision is evaluated for environmental impact and long-term performance.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      ),
    },
    {
      number: "03",
      title: "Collaborative Planning",
      description:
        "Through detailed 3D modeling and virtual reality experiences, we refine the design together. You'll see exactly how natural light, airflow, and materials work together to create your ideal space.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
    },
    {
      number: "04",
      title: "Mindful Construction",
      description:
        "We partner with certified green builders and artisans who share our commitment to quality and sustainability. Construction is managed with minimal waste and maximum attention to environmental impact.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
    },
    {
      number: "05",
      title: "Living Integration",
      description:
        "Post-completion, we provide guidance on optimizing your space's performance. From smart system training to seasonal adjustments, we ensure your sustainable design continues to evolve and improve.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
    },
  ]

  return (
    <section className="section-padding bg-warm-beige/30">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">Our Design Process</h2>
          <p className="text-lg text-muted-foreground">
            From initial vision to living reality, our collaborative approach ensures every project reflects your values
            while advancing sustainable design principles.
          </p>
        </div>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className="lg:w-1/2">
                <div className="bg-white p-8 rounded-lg shadow-sm border border-sage/10">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-sage/20 rounded-full flex items-center justify-center mr-4 text-sage-dark">
                      {step.icon}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-sage mb-1">Step {step.number}</div>
                      <h3 className="text-2xl font-serif text-charcoal">{step.title}</h3>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
              <div className="lg:w-1/2">
                <img
                  src={`/ceholder-svg-height-400-width-600-text-step-.jpg?height=400&width=600&text=Step+${step.number}+Process`}
                  alt={`${step.title} process`}
                  className="rounded-lg shadow-lg w-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

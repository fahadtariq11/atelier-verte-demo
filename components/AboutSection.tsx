export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/placeholder.svg?height=500&width=600&text=Atelier+Verte+Team"
              alt="Atelier Verte team in sustainable design studio"
              className="rounded-lg shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">About Atelier Verte</h2>
            <p className="text-lg text-neutral-600 mb-6">
              Founded in 2018, Atelier Verte emerged from a simple belief: architecture should heal, not harm. Our
              multidisciplinary team combines decades of experience in sustainable design, environmental science, and
              innovative construction techniques.
            </p>
            <p className="text-neutral-600 mb-8">
              We've completed over 150 projects across residential, commercial, and institutional sectors, each one
              pushing the boundaries of what's possible when sustainability and beauty unite. Our work has been
              recognized internationally for its innovative approach to carbon-neutral design and biophilic integration.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-sage-600 mb-2">150+</div>
                <div className="text-sm text-neutral-600">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-sage-600 mb-2">85%</div>
                <div className="text-sm text-neutral-600">Energy Reduction Average</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-sage-600 mb-2">12</div>
                <div className="text-sm text-neutral-600">Design Awards</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-sage-600 mb-2">100%</div>
                <div className="text-sm text-neutral-600">Carbon Neutral Projects</div>
              </div>
            </div>

            <a
              href="/about"
              className="inline-flex items-center px-6 py-3 bg-sage-600 text-white font-medium rounded-lg hover:bg-sage-700 transition-colors"
            >
              Learn More About Us
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

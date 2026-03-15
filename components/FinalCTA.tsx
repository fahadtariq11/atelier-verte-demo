export default function FinalCTA() {
  return (
    <section className="py-20 bg-sage-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">Ready to Create Something Extraordinary?</h2>
        <p className="text-xl text-sage-100 mb-8 leading-relaxed">
          Let's collaborate on a project that reflects your values and advances sustainable design. Together, we can
          create spaces that inspire, perform, and endure.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-sage-600 font-semibold rounded-lg hover:bg-sage-50 transition-colors"
          >
            Start Your Project
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href="/portfolio"
            className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-sage-600 transition-colors"
          >
            View Our Work
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
          </a>
        </div>

        <div className="mt-12 pt-8 border-t border-sage-500">
          <div className="grid md:grid-cols-3 gap-8 text-sage-100">
            <div>
              <div className="text-2xl font-bold text-white mb-2">Free Consultation</div>
              <p className="text-sm">Initial project discussion and sustainability assessment at no cost</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-white mb-2">Carbon Neutral</div>
              <p className="text-sm">Every project designed to achieve net-zero carbon emissions</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-white mb-2">Performance Guarantee</div>
              <p className="text-sm">We stand behind our energy efficiency and sustainability commitments</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function SocialProof() {
  const testimonials = [
    {
      quote:
        "Atelier Verte transformed our vision into a stunning reality. Their sustainable approach didn't compromise on beauty - it enhanced it.",
      author: "Sarah Chen",
      title: "CEO, GreenTech Solutions",
      image: "/placeholder.svg?height=60&width=60&text=SC",
    },
    {
      quote:
        "The team's expertise in biophilic design created a workspace that our employees absolutely love. Productivity and wellbeing have both improved significantly.",
      author: "Michael Rodriguez",
      title: "Facilities Director, Innovation Hub",
      image: "/placeholder.svg?height=60&width=60&text=MR",
    },
    {
      quote:
        "Our new home is not just beautiful - it's a living example of how architecture can be both luxurious and environmentally responsible.",
      author: "Emma Thompson",
      title: "Homeowner",
      image: "/placeholder.svg?height=60&width=60&text=ET",
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it - hear from the people who've experienced our sustainable design approach
            firsthand.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-sage/5 p-8 rounded-lg border border-sage/10 hover:shadow-md transition-shadow"
            >
              <div className="mb-6">
                <svg className="w-8 h-8 text-sage mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                </svg>
                <p className="text-charcoal italic mb-6 leading-relaxed">"{testimonial.quote}"</p>
              </div>
              <div className="flex items-center">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full mr-4 border-2 border-sage/20"
                />
                <div>
                  <div className="font-semibold text-charcoal">{testimonial.author}</div>
                  <div className="text-sm text-sage-dark">{testimonial.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

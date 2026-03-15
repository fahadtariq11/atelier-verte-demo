import Image from "next/image"

export default function About() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6">
                Welcome to
                <span className="text-primary block">Atelier Verte inc.</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                At Atelier Verte inc., we cater to clients who understand the value of meticulous, custom-tailored
                design for their space. We have completed numerous remarkable projects with our signature sustainable
                yet luxurious aesthetic.
              </p>
              <p className="text-lg text-muted-foreground">
                Our work has been awarded gold for "Sustainable Design of the Year" by the Canadian Architecture
                Association (CAA) and has been featured in Architectural Digest, Dwell Magazine, and Azure Magazine.
              </p>
            </div>
            <div className="relative">
              <Image
                src="/designer-portrait.jpg"
                alt="Elena Rodriguez, Principal Architect"
                width={650}
                height={800}
                className="w-full h-[32rem] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-muted">
        <div className="container-custom text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8">Our Mission & Philosophy</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-muted-foreground mb-6">
              We believe that exceptional architecture should not only inspire but also respect our planet. Our mission
              is to create spaces that seamlessly blend innovative design with sustainable practices, proving that
              environmental responsibility and aesthetic excellence can coexist beautifully.
            </p>
            <p className="text-lg text-muted-foreground">
              At Atelier Verte inc., we're not just about creating beautiful spaces; we're dedicated to crafting
              experiences that resonate deeply with our clients and contribute positively to our communities and
              environment.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

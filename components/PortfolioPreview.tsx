export default function PortfolioPreview() {
  const projects = [
    {
      id: 1,
      image: "/project-1.jpg",
      title: "Modern Kitchen Design",
    },
    {
      id: 2,
      image: "/project-2.jpg",
      title: "Contemporary Living Space",
    },
    {
      id: 3,
      image: "/project-3.jpg",
      title: "Luxury Bathroom Design",
    },
  ]

  return (
    <section className="section-padding bg-warm-sand">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="aspect-square overflow-hidden rounded-lg">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

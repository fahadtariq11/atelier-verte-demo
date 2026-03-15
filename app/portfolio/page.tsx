"use client"
import Image from "next/image"
import { useEffect, useState } from "react"
import { scrollWindowToTopInstant } from "@/lib/scroll"

type Project = {
  id: number
  title: string
  category: string
  featuredImage: string
  accentImage: string
  summary: string
  description: string[]
  scopeOfWork: string[]
  galleryImages: string[]
  location?: string
  year?: string
  firm?: string
}

const projects: Project[] = [
  {
    id: 1,
    title: "The Farmer’s Cuisine – Restaurant Renovation, Winnipeg, MB",
    category: "Commercial",
    featuredImage: "/project-images/farmers-cuisine/1.jpeg",
    accentImage: "/project-images/farmers-cuisine/1.jpeg",
    summary: "Biophilic accents, custom millwork, and thoughtful lighting",
    description: [
      "This project involved the interior renovation of The Farmer’s Cuisine, a restaurant in Winnipeg, MB. The goal was to create a warm and modern dining space that feels comfortable while still having a strong design identity.",
      "The design uses natural textures, warm colors, and soft lighting to create a relaxed atmosphere. Dark stone walls, custom wood panels, and greenery were added to bring depth and a connection to nature into the space.",
      "Features such as backlit fluted panels, hanging plants, and pendant lights help define different seating areas while adding visual interest throughout the restaurant.",
      "The project included design development, material selection, coordination with vendors, and on-site supervision to ensure the space was built as planned.",
    ],
    scopeOfWork: [
      "Interior design concept",
      "Space planning",
      "Custom millwork design",
      "Lighting design",
      "Material and finish selection",
      "Vendor coordination",
      "Site supervision",
    ],
    galleryImages: [
      "/project-images/farmers-cuisine/2.jpeg",
      "/project-images/farmers-cuisine/3.jpeg",
      "/project-images/farmers-cuisine/4.jpeg",
      "/project-images/farmers-cuisine/5.jpeg",
      "/project-images/farmers-cuisine/6.jpeg",
      "/project-images/farmers-cuisine/7.jpeg",
      "/project-images/farmers-cuisine/8.png",
      "/project-images/farmers-cuisine/9.png",
      "/project-images/farmers-cuisine/10.png",
      "/project-images/farmers-cuisine/11.png",
      "/project-images/farmers-cuisine/12.png",
    ],
  },
  {
    id: 2,
    title: "Kahaani - East Indian and Hakka Cuisine",
    category: "Commercial",
    featuredImage: "/project-images/kahaani/1.png",
    accentImage: "/project-images/kahaani/1.png",
    summary: "Traditional inspiration with a modern dining experience",
    description: [
      "Kahaani was designed as a space that reflects the richness of Indian culture while maintaining a contemporary and welcoming atmosphere. The concept draws inspiration from traditional architecture, patterns, and materials, creating an interior that feels warm, vibrant, and full of character.",
      "Arched forms, intricate screens, and decorative niches were used throughout the space to reference classic Indian design elements. These features were balanced with modern furniture, clean lines, and layered lighting to keep the environment fresh and comfortable for today's dining experience.",
      "The palette combines earthy tones with deeper colors and warm metallic accents, helping create a lively yet elegant setting. Custom lighting, patterned surfaces, and curated artwork work together to build visual depth and storytelling within the space.",
      "Each area of the restaurant was thoughtfully designed to create variety in seating and atmosphere, from intimate dining corners to open social areas. The result is a restaurant environment that feels immersive, memorable, and rooted in cultural identity while remaining modern and refined.",
    ],
    scopeOfWork: [
      "Interior Design",
      "Concept Development",
      "Space Planning",
      "Custom Design Elements",
    ],
    galleryImages: [
      "/project-images/kahaani/1.png",
      "/project-images/kahaani/2.png",
      "/project-images/kahaani/3.png",
      "/project-images/kahaani/4.png",
      "/project-images/kahaani/5.png",
      "/project-images/kahaani/6.png",
      "/project-images/kahaani/7.png",
      "/project-images/kahaani/8.png",
      "/project-images/kahaani/9.png",
      "/project-images/kahaani/10.png",
      "/project-images/kahaani/11.png",
      "/project-images/kahaani/12.png",
    ],
    location: "801 Regent Ave W #11, Winnipeg, MB, R2C 3A7",
    year: "2026",
    firm: "Atelier Verte",
  },
  {
    id: 3,
    title: "Rajan Jewellers – Retail Interior Design",
    category: "Commercial",
    featuredImage: "/project-images/rajan-jewellers/01.png",
    accentImage: "/project-images/rajan-jewellers/01.png",
    summary: "Luxury retail space designed to highlight traditional Indian gold jewellery.",
    description: [
      "Rajan Jewellers was designed as a refined retail environment that combines modern interior design with elements inspired by traditional Indian aesthetics. The space focuses on clarity, warmth, and elegance, allowing the jewellery to remain the central visual focus.",
      "Backlit display niches, marble finishes, and warm gold accents create a bright and luxurious atmosphere. Illuminated shelving and glass showcases were carefully arranged to present each piece clearly while maintaining a clean and balanced layout. Comfortable seating areas were also integrated to support personalized consultations with clients.",
      "The result is a modern jewellery store that feels elegant, welcoming, and visually focused on the craftsmanship of the jewellery.",
    ],
    scopeOfWork: [
      "Interior Design",
      "Concept Development",
      "Space Planning",
      "Custom Display Design",
    ],
    galleryImages: [
      "/project-images/rajan-jewellers/01.png",
      "/project-images/rajan-jewellers/02.png",
      "/project-images/rajan-jewellers/03.png",
      "/project-images/rajan-jewellers/04.png",
      "/project-images/rajan-jewellers/05.png",
    ],
    location: "1800 Leila Avenue, Unit 07, Winnipeg, MB",
    year: "2026",
    firm: "Atelier Verte",
  },
]

export default function Portfolio() {
  const [selected, setSelected] = useState<Project | null>(null)

  useEffect(() => {
    const syncSelectedProject = () => {
      const params = new URLSearchParams(window.location.search)
      const projectId = params.get("project")

      if (!projectId) {
        setSelected(null)
        return
      }

      const matchingProject = projects.find((project) => project.id === Number(projectId)) ?? null
      setSelected(matchingProject)
    }

    syncSelectedProject()
    window.addEventListener("popstate", syncSelectedProject)

    return () => window.removeEventListener("popstate", syncSelectedProject)
  }, [])

  const handleOpen = (project: Project) => {
    const nextUrl = `${window.location.pathname}?project=${project.id}`
    window.history.pushState({ projectId: project.id }, "", nextUrl)
    scrollWindowToTopInstant()
    setSelected(project)
  }

  const scopeColumns = selected
    ? [
        selected.scopeOfWork.slice(0, 3),
        selected.scopeOfWork.slice(3, 6),
        selected.scopeOfWork.slice(6, 8),
      ]
    : []

  return (
    <main className={selected ? "pt-16" : "pt-16"}>
      {/* Hero Section */}
      {!selected && (
        <section className="bg-muted py-6 md:py-8">
          <div className="container-custom text-center">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-4">Our Portfolio</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our collection of award-winning architectural projects that showcase our commitment to sustainable
              design and innovative solutions.
            </p>
          </div>
        </section>
      )}

      {/* Projects Grid (hidden when a project is selected) */}
      {!selected && (
        <section className="pt-5 pb-16 md:pt-6 md:pb-24">
          <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8 xl:px-8">
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 xl:gap-9">
              {projects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleOpen(project)}
                  className="group flex h-full w-full flex-col justify-start bg-transparent p-0 text-left align-top"
                  style={{ outline: 'none' }}
                >
                  <div className="relative overflow-hidden mb-4">
                    <Image
                      src={project.featuredImage || "/placeholder.svg"}
                      alt={project.title}
                      width={400}
                      height={300}
                      className="h-[26rem] w-full object-cover transition-transform duration-300 group-hover:scale-105 lg:h-[30rem]"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="flex flex-1 flex-col space-y-2">
                    <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{project.summary}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
      {/* Project details displayed on the page */}
      {selected && (
        <section className="bg-white animate-fade-in-up pt-8 pb-16 md:pt-10 md:pb-24">
          <div className="container-custom space-y-12">
            <div className="relative left-1/2 grid w-screen -translate-x-1/2 grid-cols-1 items-start gap-10 pr-0 sm:pr-2 lg:min-h-[calc(100vh-10rem)] lg:grid-cols-[1.1fr_1fr] lg:items-stretch lg:gap-12 lg:pr-4 xl:pr-8">
              <div className="relative overflow-hidden bg-muted shadow-lg lg:h-full">
                <Image
                  src={selected.featuredImage || "/placeholder.svg"}
                  alt={selected.title}
                  width={1600}
                  height={1200}
                  className={`w-full object-cover ${selected.id === 3 ? "h-[40rem] lg:h-full" : "h-[55rem] lg:h-full"}`}
                />
              </div>
              <div className="flex h-full min-h-0 flex-col gap-6 lg:gap-8 lg:pt-1">
                <div className="lg:-mt-3">
                  <h2 className="font-serif text-3xl font-bold text-charcoal md:text-4xl">{selected.title}</h2>
                  {(selected.location || selected.year || selected.firm) && (
                    <div className="mt-4 space-y-1 text-base text-charcoal/70 md:text-lg">
                      {selected.location && <p>{selected.location}</p>}
                      <div className="flex flex-wrap gap-x-6 gap-y-1">
                        {selected.year && <p>Year: {selected.year}</p>}
                        {selected.firm && <p>Firm: {selected.firm}</p>}
                      </div>
                    </div>
                  )}
                </div>
                <div className="relative h-56 w-40 self-center overflow-hidden rounded-full border-4 border-warm-sand shadow-md lg:h-68 lg:w-52">
                  <Image
                    src={selected.accentImage || "/placeholder.svg"}
                    alt={`${selected.title} detail view`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-5 text-lg leading-relaxed text-charcoal/80 md:text-xl lg:flex-1 lg:overflow-y-auto lg:pr-3">
                  {selected.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative left-1/2 w-screen -translate-x-1/2 px-3 sm:px-6 lg:px-10 xl:px-14">
              <div className="bg-muted/50 p-8 md:p-10 lg:p-12">
                <h3 className="font-serif text-2xl font-semibold text-charcoal">Scope of Work</h3>
                <div className="mt-6 grid gap-8 text-muted-foreground md:grid-cols-3">
                  {scopeColumns.map((column, columnIndex) => (
                    <ul key={`scope-column-${columnIndex}`} className="space-y-4">
                      {column.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-2 h-2 w-2 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            </div>

            {selected.galleryImages.length > 0 && (
              <div className="relative left-1/2 w-screen -translate-x-1/2 space-y-14 px-3 sm:px-6 lg:px-10 xl:px-14">
                {selected.id === 1 && selected.galleryImages.length >= 2 ? (
                  <>
                    {Array.from({ length: Math.ceil(Math.min(selected.galleryImages.length, 6) / 2) }, (_, pairIndex) => {
                      const pairImages = selected.galleryImages.slice(pairIndex * 2, pairIndex * 2 + 2)

                      return (
                        <div key={`farmers-pair-${pairIndex}`} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                          {pairImages.map((image, imageIndex) => {
                            const galleryIndex = pairIndex * 2 + imageIndex

                            return (
                              <div key={`${image}-${galleryIndex}`} className="relative overflow-hidden bg-muted shadow-lg">
                                <Image
                                  src={image || "/placeholder.svg"}
                                  alt={`${selected.title} gallery image ${galleryIndex + 2}`}
                                  width={1200}
                                  height={1800}
                                  className="h-[42rem] w-full object-cover md:h-[52rem] lg:h-[64rem]"
                                />
                              </div>
                            )
                          })}
                        </div>
                      )
                    })}

                    {selected.galleryImages.slice(6).map((image, index) => (
                      <div key={`${image}-${index + 8}`} className="relative overflow-hidden bg-muted shadow-lg">
                        <Image
                          src={image || "/placeholder.svg"}
                          alt={`${selected.title} gallery image ${index + 8}`}
                          width={2000}
                          height={1300}
                          className="h-[34rem] w-full object-cover md:h-[44rem] lg:h-[56rem]"
                        />
                      </div>
                    ))}
                  </>
                ) : (
                  selected.galleryImages.map((image, index) => (
                    <div key={`${image}-${index}`} className="relative overflow-hidden bg-muted shadow-lg">
                      <Image
                        src={image || "/placeholder.svg"}
                        alt={`${selected.title} gallery image ${index + 1}`}
                        width={2000}
                        height={1300}
                        className="h-[34rem] w-full object-cover md:h-[44rem] lg:h-[56rem]"
                      />
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  )
}

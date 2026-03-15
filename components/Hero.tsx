"use client"
import { useState, useEffect } from "react"

const images = [
  "/hero1.jpg",
  "/hero2.jpg",
  "/hero3.jpg",
  "/hero4.jpg",
  "/hero5.jpg",
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  const prevSlide = () => setCurrent((current - 1 + images.length) % images.length)
  const nextSlide = () => setCurrent((current + 1) % images.length)

  // Timer for auto-advance
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrent((current + 1) % images.length)
    }, 5000)
    return () => clearTimeout(timer)
  }, [current])

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={images[current]} alt={`Hero ${current + 1}`} className="w-full h-full object-cover transition-all duration-700" />
        <div className="absolute inset-0 bg-black/30 pointer-events-none z-10"></div>
      </div>

  <div className="container-custom text-center relative z-10">
        <div className="max-w-4xl mx-auto animate-fade-in-up mt-24">
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6 text-balance leading-tight">
            Discover the essence of impeccable architecture with designs that make a statement.
          </h1>
        </div>
        {/* Pagination Dots */}
        <div className="flex justify-center items-center gap-3 mt-65">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${current === idx ? "bg-white border-peach-dark" : "bg-white/40 border-white/60"}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Navigation Arrows rendered last, always on top */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-charcoal rounded-full p-6 sm:p-4 shadow-lg z-[100] focus:outline-none focus:ring-2 focus:ring-peach/50 active:scale-95"
        style={{ touchAction: 'manipulation', minWidth: 48, minHeight: 48 }}
        aria-label="Previous slide"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-charcoal rounded-full p-6 sm:p-4 shadow-lg z-[100] focus:outline-none focus:ring-2 focus:ring-peach/50 active:scale-95"
        style={{ touchAction: 'manipulation', minWidth: 48, minHeight: 48 }}
        aria-label="Next slide"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 6 15 12 9 18"></polyline></svg>
      </button>
    </section>
  )
}

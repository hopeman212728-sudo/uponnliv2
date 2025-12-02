"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface CarouselSlide {
  image: string
  title: string
  description: string
}

interface ImageCarouselProps {
  slides: CarouselSlide[]
  autoPlayInterval?: number
}

const ImageCarousel = ({ slides, autoPlayInterval = 5000 }: ImageCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length)
    }, autoPlayInterval)

    return () => clearInterval(timer)
  }, [isAutoPlay, slides.length, autoPlayInterval])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlay(false)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlay(false)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length)
    setIsAutoPlay(false)
  }

  useEffect(() => {
    if (!isAutoPlay) {
      const resumeTimer = setTimeout(() => setIsAutoPlay(true), 8000)
      return () => clearTimeout(resumeTimer)
    }
  }, [isAutoPlay])

  const currentSlide = slides[currentIndex]

  return (
    <div className="relative w-full group">
      {/* Main carousel container */}
      <div className="relative w-full overflow-hidden rounded-2xl border border-border bg-card/50 shadow-2xl">
        {/* Slides */}
        <div className="relative aspect-video w-full bg-gradient-to-br from-primary/5 via-background to-accent/5">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <img src={slide.image || "/placeholder.svg"} alt={slide.title} className="w-full h-full object-cover" />
              {/* Dark overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            </div>
          ))}

          {/* Content overlay */}
          <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
            <div className="max-w-2xl">
              <h3 className="text-3xl md:text-4xl font-bold mb-3 text-balance">{currentSlide.title}</h3>
              <p className="text-lg text-white/90 leading-relaxed">{currentSlide.description}</p>
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Dots indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? "w-8 bg-white" : "w-2 bg-white/50 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Slide counter */}
        <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-black/30 backdrop-blur-sm text-white text-sm font-medium">
          {currentIndex + 1} / {slides.length}
        </div>
      </div>
    </div>
  )
}

export { ImageCarousel }
export default ImageCarousel

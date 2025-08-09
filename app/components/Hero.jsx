'use client'

import { useState, useEffect } from 'react'

const images = [
  '/assets/hero1.jpg',
  '/assets/hero2.jpg',
  '/assets/hero3.jpg',
  '/assets/hero4.jpg',
  '/assets/hero5.jpg',
]

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, 5000) // change every 5s
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Images */}
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Slide ${index + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 flex items-center justify-center px-6 text-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            VOVA MOON STUDIO
          </h1>
          <p className="text-white text-lg md:text-2xl mb-6">
            Capturing Life’s Most Beautiful Moments
          </p>
          <a
            href="/portfolio"
            className="inline-block bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition"
          >
            View Portfolio
          </a>
        </div>
      </div>
    </section>
  )
}
export default Hero;
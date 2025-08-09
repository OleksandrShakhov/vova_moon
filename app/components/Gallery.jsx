'use client'

import { useState } from 'react'
import { IoMdClose, IoIosArrowBack, IoIosArrowForward, IoMdSearch } from 'react-icons/io'

const photoSessions = [
  {
    id: 1,
    thumbnail: '/assets/gallery/session1/thumb.jpg',
    images: [
      '/assets/gallery/session1/1.jpg',
      '/assets/gallery/session1/2.jpg',
      '/assets/gallery/session1/3.jpg',
      '/assets/gallery/session1/4.jpg',
      '/assets/gallery/session1/5.jpg',
    ],
  },
  {
    id: 2,
    thumbnail: '/assets/gallery/session2/thumb.jpg',
    images: [
      '/assets/gallery/session2/1.jpg',
      '/assets/gallery/session2/2.jpg',
    ],
  },
  {
    id: 3,
    thumbnail: '/assets/gallery/session3/thumb.jpg',
    images: [
      '/assets/gallery/session3/1.jpg',
      '/assets/gallery/session3/2.jpg',
      '/assets/gallery/session3/3.jpg',
    ],
  },
  {
    id: 4,
    thumbnail: '/assets/gallery/session4/thumb.jpg',
    images: [
      '/assets/gallery/session4/1.jpg',
      '/assets/gallery/session4/2.jpg',
      '/assets/gallery/session4/3.jpg',
    ],
  },
  {
    id: 5,
    thumbnail: '/assets/gallery/session5/thumb.jpg',
    images: [
      '/assets/gallery/session4/1.jpg',
      '/assets/gallery/session4/2.jpg',
      '/assets/gallery/session4/3.jpg',
    ],
  },
  {
    id: 6,
    thumbnail: '/assets/gallery/session6/thumb.jpg',
    images: [
      '/assets/gallery/session4/1.jpg',
      '/assets/gallery/session4/2.jpg',
      '/assets/gallery/session4/3.jpg',
    ],
  },
]

export function Gallery() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSession, setActiveSession] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const openModal = (session, index) => {
    setActiveSession(session)
    setActiveIndex(index)
    setIsOpen(true)
  }

  const closeModal = () => {
    setIsOpen(false)
    setActiveSession(null)
    setActiveIndex(0)
  }

  const prevImage = () => {
    if (activeIndex > 0) setActiveIndex((prev) => prev - 1)
  }

  const nextImage = () => {
    if (activeIndex < activeSession.images.length - 1)
      setActiveIndex((prev) => prev + 1)
  }

  return (
    <section className="py-20 bg-[#0e0e0e] text-white px-4 sm:px-6 lg:px-20">
      <h2 className="text-4xl font-bold text-center mb-6">Gallery</h2>
      <p className="text-center max-w-3xl mx-auto text-gray-300 mb-12 text-lg">
        Step into moments frozen in time. Browse through curated photo sessions — from heartfelt weddings to stunning portraits. Each image captures emotion, beauty, and a story worth remembering.
      </p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {photoSessions.map((session) => (
          <div
            key={session.id}
            onClick={() => openModal(session, 0)}
            className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 cursor-pointer group"
          >
            <img
              src={session.thumbnail}
              alt={`Session ${session.id}`}
              className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {/* Frosted Blur Overlay on Hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white backdrop-blur-md bg-white/20">
              <IoMdSearch className="text-5xl mb-2" />
              <span className="text-lg font-semibold">View Photos</span>
            </div>
          </div>
        ))}
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80">
          <div className="relative max-w-5xl w-full px-6">
            {/* Close Button */}
            <button
              className="absolute top-6 right-6 text-white text-3xl z-10"
              onClick={closeModal}
              aria-label="Close"
            >
              <IoMdClose />
            </button>

            {/* Image Preview */}
            <img
              src={activeSession.images[activeIndex]}
              alt="Preview"
              className="w-full h-[70vh] object-contain rounded-lg transition-all"
            />

            {/* Left Arrow */}
            <div className="absolute top-1/2 left-2 -translate-y-1/2 z-10">
              <button
                onClick={prevImage}
                disabled={activeIndex === 0}
                className={`text-4xl p-2 transition ${
                  activeIndex === 0
                    ? 'text-gray-600 cursor-not-allowed'
                    : 'text-white hover:text-[#999]'
                }`}
              >
                <IoIosArrowBack />
              </button>
            </div>

            {/* Right Arrow */}
            <div className="absolute top-1/2 right-2 -translate-y-1/2 z-10">
              <button
                onClick={nextImage}
                disabled={activeIndex === activeSession.images.length - 1}
                className={`text-4xl p-2 transition ${
                  activeIndex === activeSession.images.length - 1
                    ? 'text-gray-600 cursor-not-allowed'
                    : 'text-white hover:text-[#999]'
                }`}
              >
                <IoIosArrowForward />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery

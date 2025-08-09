'use client'

import { FaCameraRetro, FaUsers, FaPortrait, FaBriefcase, FaBoxOpen, FaMagic } from 'react-icons/fa'

const services = [
  {
    icon: <FaCameraRetro size={40} />,
    title: 'Wedding Photography',
    description:
      'Capturing your special day with beautiful, timeless images full of emotion and love.',
  },
  {
    icon: <FaUsers size={40} />,
    title: 'Event Photography',
    description:
      'Professional coverage for birthdays, parties, corporate events, and more.',
  },
  {
    icon: <FaPortrait size={40} />,
    title: 'Portrait Photography',
    description:
      'Expressive portraits that reveal your unique personality and style.',
  },
  {
    icon: <FaBriefcase size={40} />,
    title: 'Corporate Photography',
    description:
      'High-quality photos for business profiles, team photos, and marketing materials.',
  },
  {
    icon: <FaBoxOpen size={40} />,
    title: 'Product Photography',
    description:
      'Showcase your products with clean, attractive images that boost sales.',
  },
  {
    icon: <FaMagic size={40} />,
    title: 'Photo Editing',
    description:
      'Expert retouching and editing services to make your photos flawless.',
  },
]

export function Services() {
  return (
    <section className="py-20 px-6 sm:px-12 lg:px-24 bg-[#121212] text-[#EDEDED]">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-extrabold mb-4">Our Services</h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Whether it’s your wedding day or a corporate event, Vova Moon provides professional photography services tailored to your needs.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {services.map(({ icon, title, description }) => (
          <div
            key={title}
            className="bg-[#1E1E1E] rounded-xl p-8 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition-shadow cursor-default"
          >
            <div className="text-[#537D5D] mb-6">{icon}</div>
            <h3 className="text-2xl font-semibold mb-3">{title}</h3>
            <p className="text-gray-400">{description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services

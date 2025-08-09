'use client'

import { FaCalendarAlt, FaSmile, FaCameraRetro } from 'react-icons/fa'

export function About() {
  return (
    <section className="py-24 px-6 md:px-20 bg-[#121212] text-[#EDEDED]">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16">

        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-5xl font-extrabold mb-6 tracking-tight font-sans">
            About <span style={{ color: '#537D5D' }}>Vova Moon</span>
          </h2>
          <p className="text-lg md:text-xl text-[#A0A0A0] leading-relaxed font-light max-w-3xl mx-auto md:mx-0">
            Photographer. Creator. Explorer.<br /><br />
            With over <span className="inline-flex items-center text-[#537D5D] font-semibold">
              <FaCalendarAlt className="mr-2" />12 years of masterful experience
            </span> and a trusted track record of <span className="inline-flex items-center text-[#537D5D] font-semibold">
              <FaSmile className="mr-2" />300+ delighted clients
            </span>, Vova Moon transforms moments into unforgettable memories. Specializing in <span className="inline-flex items-center text-[#537D5D] font-semibold">
              <FaCameraRetro className="mr-2" />weddings, events, and portraits photography
            </span>, every shot captures not just an image — but the vibrant, authentic story that lasts a lifetime. Choose Vova Moon to make your special moments truly timeless.
          </p>
        </div>

        {/* Portrait Image */}
        <div className="md:w-1/2 max-w-md rounded-xl overflow-hidden shadow-lg ring-1 ring-[#537D5D]/30">
          <img
            src="/assets/about.jpg"
            alt="Vova Moon Portrait"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  )
}

export default About;

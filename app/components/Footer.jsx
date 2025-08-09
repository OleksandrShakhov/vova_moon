'use client'

import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
} from 'react-icons/fa'

export function Footer() {
  return (
    <footer className="bg-[#121212] text-[#EDEDED] py-10 px-6 sm:px-10 lg:px-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Brand */}
        <div className="text-xl font-extrabold tracking-wide">
          <span className="text-[#537D5D]">VOVA MOON</span> Studio
        </div>

        {/* Navigation Links */}
        <nav className="flex space-x-6 text-gray-400">
          <a href="/" className="hover:text-[#537D5D] transition">
            Home
          </a>
          <a href="/about" className="hover:text-[#537D5D] transition">
            About
          </a>
          <a href="/portfolio" className="hover:text-[#537D5D] transition">
            Portfolio
          </a>
          <a href="/contact" className="hover:text-[#537D5D] transition">
            Contact
          </a>
        </nav>

        {/* Contact Info & Social */}
        <div className="flex flex-col items-center md:items-end space-y-4 text-gray-400">
          <p>vova@example.com</p>
          <p>+1 (234) 567-890</p>
          <div className="flex space-x-4 text-[#537D5D] text-lg">
            <a href="#" aria-label="Instagram" className="hover:text-[#46694e] transition">
              <FaInstagram />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-[#46694e] transition">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-[#46694e] transition">
              <FaTwitter />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-[#46694e] transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center text-gray-600 text-sm">
        &copy; {new Date().getFullYear()} Vova Moon Studio. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer

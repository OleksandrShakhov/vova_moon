'use client'

import Link from 'next/link'

export function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 w-[90%] max-w-7xl z-50 bg-white/10 backdrop-blur-md rounded-full border border-white/10 shadow-lg px-6 py-3">
      <div className="flex items-center justify-between text-white">
        {/* Logo or Name */}
        <Link href="/" className="text-lg md:text-xl font-semibold tracking-wide">
          VOVA_MOON STUDIO
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex space-x-12 text-sm">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/portfolio">Portfolio</NavLink>
          <NavLink href="/services">Services</NavLink>
          <NavLink href="/about">About</NavLink>
          <NavLink href="/contact">Contact</NavLink>
        </div>
      </div>
    </nav>
  )
}

function NavLink({ href, children }) {
  return (
    <Link
      href={href}
      className="relative group transition"
    >
      <span>{children}</span>
      <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full"></span>
    </Link>
  )
}
export default Navbar;
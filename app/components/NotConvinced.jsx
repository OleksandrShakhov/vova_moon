'use client'

export function NotConvinced() {
  return (
    <section className="bg-[#1E1E1E] text-[#EDEDED] py-12 px-6 sm:px-10 lg:px-20 rounded-lg max-w-4xl mx-auto m-16 text-center shadow-md">
      <h3 className="text-2xl font-semibold mb-4">Not convinced yet?</h3>
      <p className="mb-6 text-gray-400 max-w-xl mx-auto">
        We understand choosing the right photographer is important. 
        Reach out for a free consultation or check out our portfolio to see our work in action.
      </p>
      <a
        href="/contact"
        className="inline-block bg-[#537D5D] hover:bg-[#46694e] transition-colors text-white font-semibold py-3 px-8 rounded-md"
      >
        Contact Us
      </a>
    </section>
  )
}

export default NotConvinced

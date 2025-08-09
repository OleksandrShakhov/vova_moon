'use client'

import { useState } from 'react'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Add form submission logic here
    setSubmitted(true)
  }

  return (
    <section className="bg-[#121212] px-6 sm:px-10 lg:px-12">
      <div className="max-w-2xl mx-auto bg-[#1a1a1a] text-[#EDEDED] p-10 sm:p-12 rounded-lg shadow-lg">
        <h2 className="text-3xl font-extrabold text-center mb-10">Contact</h2>

        {submitted ? (
          <p className="text-center text-green-400 text-lg">
            Thank you for reaching out! We will get back to you soon.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block mb-1 font-semibold">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-700 bg-[#1E1E1E] p-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#537D5D]"
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-1 font-semibold">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-700 bg-[#1E1E1E] p-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#537D5D]"
              />
            </div>

            <div>
              <label htmlFor="message" className="block mb-1 font-semibold">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-700 bg-[#1E1E1E] p-2.5 text-white placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-[#537D5D]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#537D5D] hover:bg-[#46694e] transition-colors text-white font-semibold py-2.5 rounded-md"
            >
              Send Message
            </button>
          </form>
        )}

        <div className="mt-12 text-center text-gray-400 text-sm">
          <p>Or reach out directly:</p>
          <p className="mt-1">
            Email:{' '}
            <a
              href="mailto:vova@example.com"
              className="text-[#537D5D] hover:underline"
            >
              vova@example.com
            </a>
          </p>
          <p className="mt-1">
            Phone:{' '}
            <a
              href="tel:+1234567890"
              className="text-[#537D5D] hover:underline"
            >
              +1 (234) 567-890
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact

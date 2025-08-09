'use client'

export function Pricing() {
  const plans = [
    {
      title: 'Basic',
      price: '$299',
      features: [
        'Up to 2 hours coverage',
        '50 edited photos',
        'Online gallery',
        'Print release',
      ],
      cta: 'Choose Basic',
    },
    {
      title: 'Premium',
      price: '$599',
      features: [
        'Up to 6 hours coverage',
        '150 edited photos',
        'Online gallery',
        'Print release',
        'Photo album included',
      ],
      cta: 'Choose Premium',
    },
    {
      title: 'Individual',
      price: 'Custom',
      features: [
        'Tailored packages',
        'Flexible hours',
        'Custom photo selection',
        'Personal consultation',
      ],
      cta: 'Contact Us',
    },
  ]

  return (
    <section className="py-20 bg-[#121212] text-white px-6 sm:px-10 lg:px-20">
      <h2 className="text-4xl font-extrabold text-center mb-12">Pricing Plans</h2>
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
        {plans.map(({ title, price, features, cta }) => (
          <div
            key={title}
            className="bg-[#1E1E1E] rounded-xl shadow-lg p-8 flex flex-col"
          >
            <h3 className="text-2xl font-bold mb-4">{title}</h3>
            <p className="text-5xl font-extrabold mb-6">{price}</p>
            <ul className="mb-8 space-y-3 flex-1">
              {features.map((feature, i) => (
                <li key={i} className="before:content-['✓'] before:text-[#537D5D] before:mr-2">
                  {feature}
                </li>
              ))}
            </ul>
            <button
              className="mt-auto bg-[#537D5D] hover:bg-[#46694e] transition-colors text-white py-3 rounded-md font-semibold"
              type="button"
            >
              {cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Pricing;

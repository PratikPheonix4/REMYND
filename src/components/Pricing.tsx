import { motion, cubicBezier } from 'framer-motion'
import { site } from '@/config/site'

const shared = {
  ease: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  duration: 0.6,
} as const

export function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-32">
      <div className="mx-auto max-w-720 px-6">
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#1b7a46] mb-2">
            Pricing
          </span>
          <h2 className="text-2xl lg:text-3xl font-semibold leading-tight tracking-tight">
            Simple packs, one location or many
          </h2>
          <p className="mt-4 text-lg text-[#8b8a87]">
            Setup includes your Google Form, QR card, WhatsApp reminders and the owner app.
          </p>
        </div>
        <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 gap-6">
          {site.pricing.packs.map((pack) => (
            <motion.div
              key={pack.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ ease: cubicBezier(0.2, 0.8, 0.2, 1), duration: shared.duration }}
              className={cn(
                'p-6 rounded-2xl bg-nearblack/5',
                pack.name === 'Standard' ? 'border-2 border-[#1b7a46]' : 'border'
              )}
            >
              <div className="flex justify-between items-baseline gap-2 mb-2">
                <h3 className="text-xl lg:text-2xl font-bold tracking-tight">
                  {pack.name}
                </h3>
                <span className="text-lg font-bold text-[#1b7a46]">{pack.monthly}</span>
              </div>
              <div className="text-sm text-[#8b8a87] mb-4">
                {pack.locations} · {pack.setup} setup
              </div>
              <ul className="list-none p-0 m-0 space-y-0">
                {pack.includes.map((feature) => (
                  <li key={feature} className="py-2 border-b text-sm text-[#8b8a87] last:border-0 flex items-center gap-2">
                    <span className="text-[#1b7a46] font-bold">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <p className="mt-8 text-sm text-[#8b8a87] border-t pt-6">
          ⓘ {site.pricing.metaNote}
        </p>
      </div>
    </section>
  )
}

import { cn } from '@/lib/utils'

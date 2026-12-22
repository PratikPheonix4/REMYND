import { motion, cubicBezier } from 'framer-motion'
import { site } from '@/config/site'

const shared = {
  ease: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  duration: 0.6,
} as const

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-32">
      <div className="mx-auto max-w-720 px-6">
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#1b7a46] mb-2">
            How it works
          </span>
          <h2 className="text-2xl lg:text-3xl font-semibold leading-tight tracking-tight">
            From scan to reminder, in four steps
          </h2>
          <p className="mt-4 text-lg text-[#8b8a87]">
            Members scan a QR card, details land in your sheet, a WhatsApp
            nudge arrives before expiry, and you see who is expiring.
          </p>
        </div>
        <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 gap-6">
          {site.howItWorks.map((step, i) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ ease: cubicBezier(0.2, 0.8, 0.2, 1), duration: shared.duration }}
              className="p-6 border rounded-2xl bg-nearblack/5"
            >
              <span className="block text-xs font-semibold tracking-wider uppercase text-[#1b7a46] mb-1">
                {step.label}
              </span>
              <h3 className="text-lg font-semibold mb-2">{i + 1}. {step.body.split('.')[0]}</h3>
              <p className="text-[#8b8a87]">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

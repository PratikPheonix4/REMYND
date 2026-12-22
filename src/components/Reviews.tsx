import { motion, cubicBezier } from 'framer-motion'
import { site } from '@/config/site'

export function Reviews() {
  return (
    <section id="reviews" className="py-20 lg:py-32">
      <div className="mx-auto max-w-720 px-6">
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#a33a1e] border border-[#a33a1e] bg-[#fdeee8] px-3 py-1 rounded-md mb-4">
            Sample feedback, placeholder
          </span>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#1b7a46] mb-2">
            What gym owners say
          </span>
          <h2 className="text-2xl lg:text-3xl font-semibold leading-tight tracking-tight">
            Hear from owners who use it
          </h2>
        </div>
        <div className="space-y-4">
          {site.reviews.map((review) => (
            <motion.div
              key={review.place}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ ease: cubicBezier(0.2, 0.8, 0.2, 1), duration: 0.6 }}
              className="p-6 border rounded-2xl bg-nearblack/5"
            >
              <div className="flex justify-between items-baseline mb-2">
                <div>
                  <div className="font-bold text-sm">{review.name}</div>
                  <div className="text-xs text-[#8b8a87]">{review.place}</div>
                </div>
              </div>
              <p className="text-[#8b8a87]">{review.text}</p>
              <span className="inline-flex items-center gap-1 mt-3 text-[10px] font-semibold tracking-wider uppercase text-[#a33a1e]">
                Sample feedback, placeholder
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

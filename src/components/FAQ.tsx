import { useState } from 'react'
import { motion, AnimatePresence, cubicBezier } from 'framer-motion'

const faqs = [
  {
    question: 'Why a monthly fee?',
    answer: 'Covers server costs, WhatsApp message templates, platform updates and support.',
  },
  {
    question: 'How does the gym pay Meta?',
    answer: 'WhatsApp messages are billed on the gym’s own WhatsApp Business account — Meta charges the gym directly.',
  },
  {
    question: 'Who owns the data?',
    answer: 'The gym — member details live in the gym’s own Google Sheet, not with us.',
  },
  {
    question: 'Can I cancel?',
    answer: 'Yes — you keep your data and your Google Sheet.',
  },
]

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <section id="faq" className="py-20 lg:py-32 bg-offwhite/50">
      <div className="mx-auto max-w-720 px-6">
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#1b7a46] mb-2">
            FAQ
          </span>
          <h2 className="text-2xl lg:text-3xl font-semibold leading-tight tracking-tight">
            Questions &amp; answers
          </h2>
        </div>
        <div className="flex flex-col gap-2">
          {faqs.map((faq, i) => {
            const id = `faq-${i}`
            const open = openId === id
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ ease: cubicBezier(0.2, 0.8, 0.2, 1), duration: 0.5 }}
                className="border rounded-xl bg-nearblack/5 overflow-hidden"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-6 py-4 text-left font-sans text-sm font-semibold bg-transparent border-none cursor-pointer"
                  id={id}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${id}`}
                  onClick={() => setOpenId(open ? null : id)}
                >
                  {faq.question}
                  <motion.span
                    className="w-5 h-5 rounded-full border flex items-center justify-center text-[10px] shrink-0 transition-colors"
                    style={{
                      backgroundColor: open ? '#1b7a46' : 'transparent',
                      color: open ? '#fff' : '#8b8a87',
                      borderColor: open ? '#1b7a46' : '#d8dcd6',
                    }}
                  >
                    {open ? '−' : '+'}
                  </motion.span>
                </button>
                <AnimatePresence mode="wait">
                  {open && (
                    <motion.div
                      key="panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 30,
                      }}
                      className="px-6 pb-4"
                      id={`faq-panel-${id}`}
                    >
                      <p className="text-sm text-[#8b8a87]">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

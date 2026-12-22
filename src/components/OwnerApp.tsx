import { useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence, cubicBezier } from 'framer-motion'
import { cn } from '@/lib/utils'
import { site } from '@/config/site'

export function OwnerApp() {
  const [tab, setTab] = useState(site.ownerApp.tabs[0])
  const [search, setSearch] = useState('')
  const [paidByPhone, setPaidByPhone] = useState<Record<string, boolean>>({})

  const togglePaid = (phone: string) => {
    setPaidByPhone((prev) => ({ ...prev, [phone]: !prev[phone] }))
  }

  const isPaid = useCallback(
    (member: (typeof site.ownerApp.members)[number]) =>
      paidByPhone[member.phone] ?? member.paid,
    [paidByPhone]
  )

  const filtered = useMemo(() => {
    const term = search.toLowerCase()
    return site.ownerApp.members.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(term) ||
        member.status.toLowerCase().includes(term)
      const matchesTab =
        tab === site.ownerApp.tabs[0]
          ? member.status.includes('Expiring')
          : tab === site.ownerApp.tabs[1]
            ? member.status.includes('Expired')
            : !isPaid(member)
      return matchesSearch && matchesTab
    })
  }, [search, tab, isPaid])

  return (
    <section id="owner-app" className="py-20 lg:py-32 bg-offwhite/50">
      <div className="mx-auto max-w-720 px-6">
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#1b7a46] mb-2">
            Owner app
          </span>
          <h2 className="text-2xl lg:text-3xl font-semibold leading-tight tracking-tight">
            {site.ownerApp.title}
          </h2>
          <p className="mt-4 text-lg text-[#8b8a87]">{site.ownerApp.subtitle}</p>
        </div>

        <div className="max-w-[430px] mx-auto">
          <div className="border-[14px] border-nearblack rounded-[40px] bg-black overflow-hidden relative h-[760px] lg:h-[860px]">
            <div className="h-full bg-white text-nearblack font-sans overflow-hidden flex flex-col">
              <div className="p-4 lg:p-6 flex items-center justify-between">
                <span className="text-lg lg:text-xl font-bold tracking-tight">GymRemind</span>
                <button
                  type="button"
                  aria-label="Open menu"
                  className="border-none bg-transparent text-[24px] leading-none cursor-pointer p-0"
                >
                  ≡
                </button>
              </div>
              <p className="px-6 lg:px-8 mt-2 text-sm text-[#666]">
                12 members · 3 expiring this week
              </p>

              <div className="flex gap-2 p-4 lg:p-6 mb-4">
                <input
                  type="search"
                  placeholder="Search members"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search members"
                  className="flex-1 h-10 border rounded-xl px-3 text-sm font-sans"
                />
                <button
                  type="button"
                  aria-label="Clear"
                  className="h-10 w-10 border rounded-xl bg-[#eee] text-sm"
                >
                  ╳
                </button>
              </div>

              <div className="flex gap-1.5 overflow-x-auto px-6 lg:px-8 pb-4 scrollbar-hide">
                {site.ownerApp.tabs.map((label) => (
                  <button
                    key={label}
                    type="button"
                    className={`px-3 py-1.5 rounded-full text-sm font-semibold border whitespace-nowrap transition-colors ${
                      tab === label
                        ? 'bg-[#1b7a46] text-white border-[#1b7a46]'
                        : 'bg-white text-nearblack border-[#bbb]'
                    }`}
                    aria-pressed={tab === label}
                    onClick={() => setTab(label)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto p-4 lg:p-6">
                {filtered.length === 0 ? (
                  <p className="text-center py-10 text-sm text-[#666]">
                    No members match this filter.
                  </p>
                ) : (
                  <AnimatePresence>
                    {filtered.map((member) => (
                      <motion.div
                        key={member.phone}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ ease: cubicBezier(0.2, 0.8, 0.2, 1), duration: 0.3 }}
                        className="flex items-center justify-between p-4 rounded-xl border bg-white mb-4"
                      >
                        <div className="flex-1">
                          <div className="name font-bold text-sm leading-tight">{member.name}</div>
                          <div className="status text-sm text-[#666]">{member.status}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            className={cn(
                              'h-9 rounded-sm border px-3 text-xs font-semibold',
                              isPaid(member)
                                ? 'bg-[#eaf6ec] border-[#3ba85a] text-[#2f7d4a]'
                                : 'bg-[#fdeee8] border-[#d9734a] text-[#b3431e]'
                            )}
                            aria-pressed={isPaid(member)}
                            onClick={() => togglePaid(member.phone)}
                          >
                            {isPaid(member) ? 'Paid' : 'Mark paid'}
                          </button>
                          <a
                            href={`${site.hero.primaryCtaHref}?text=Hi ${member.name.split(' ')[0]}, your plan renewal is due. Reply to renew.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="h-9 w-9 rounded-sm border border-[#25d366] bg-[#25d366] text-white text-[12px] font-bold grid place-items-center"
                            aria-label={`WhatsApp ${member.name}`}
                          >
                            💬
                          </a>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-sm text-[#8b8a87]">
            Fictional members shown for demonstration.
          </p>
        </div>
      </div>
    </section>
  )
}

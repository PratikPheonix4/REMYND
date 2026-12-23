import React from 'react'
import { motion } from 'framer-motion'
import { LazyMotion, domAnimation, MotionConfig, cubicBezier } from 'framer-motion'
import { site } from '@/config/site'
import { OrbitHero } from '@/components/ui/orbit-cards-hero'
import { HowItWorks } from './components/HowItWorks'
import { OwnerApp } from './components/OwnerApp'
import { Pricing } from './components/Pricing'
import { Reviews } from './components/Reviews'
import { FAQ } from './components/FAQ'
import { Contact } from './components/Contact'

const sections = [
  { id: 'how-it-works', Component: HowItWorks },
  { id: 'owner-app', Component: OwnerApp },
  { id: 'pricing', Component: Pricing },
  { id: 'reviews', Component: Reviews },
  { id: 'faq', Component: FAQ },
  { id: 'contact', Component: Contact },
]

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen overflow-x-hidden">
          <a href="#how-it-works" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:p-2 focus:bg-nearblack focus:text-white focus:rounded">
            Skip to content
          </a>

          <OrbitHero
            brand={site.name}
            tagline={site.tagline}
            titleLine1={site.hero.headlineLine1}
            titleLine2={site.hero.headlineLine2}
            subtitle={site.hero.subtitle}
            primaryCta={site.hero.primaryCtaLabel}
            primaryCtaHref={site.hero.primaryCtaHref}
            secondaryCta={site.hero.secondaryCtaLabel}
            secondaryCtaHref={site.hero.secondaryCtaHref}
            nav={site.nav}
            navButton={{ label: site.navButtonLabel, href: site.navButtonHref }}
            ringCards={site.ringCards}
            floatingCards={site.floatingCards}
            trustCorner={site.trustCorner}
            calmCorner={site.calmCorner}
          />

          {sections.map(({ id, Component }) => (
            <motion.section
              key={id}
              id={id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ ease: cubicBezier(0.2, 0.8, 0.2, 1), duration: 0.7 }}
              className="relative"
            >
              <Component />
            </motion.section>
          ))}
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}

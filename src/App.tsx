import React from 'react'
import { motion } from 'framer-motion'
import { LazyMotion, domAnimation, MotionConfig, cubicBezier } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { site } from '@/config/site'
import { HowItWorks } from './components/HowItWorks'
import { OwnerApp } from './components/OwnerApp'
import { Pricing } from './components/Pricing'
import { Reviews } from './components/Reviews'
import { FAQ } from './components/FAQ'
import { Contact } from './components/Contact'

// ⚠️ BLOCKER: orbit-cards-hero.tsx source code was not included in the paste.
// The "PASTE HERE" section was empty. Until it is provided, this placeholder
// hero uses the same copy from src/config/site.ts so the page is complete.
export function HeroPlaceholder() {
  return (
    <section id="hero" className="relative bg-offwhite min-h-[90vh] flex flex-col items-center justify-center px-6 lg:px-12 pt-20 lg:pt-32 pb-12">
      <nav className="absolute inset-x-0 top-0 z-50 px-6 py-4 lg:px-12">
        <div className="max-w-720 mx-auto flex items-center justify-between">
          <a href="#" className="text-xl font-bold text-nearblack tracking-tight">
            {site.name}
          </a>
          <div className="hidden lg:flex items-center gap-8 text-sm text-[#8b8a87]">
            {site.nav.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#1b7a46] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a href={site.navButtonHref} className="text-nearblack font-semibold">
              {site.navButtonLabel}
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-720 text-center lg:max-w-800">
        <h1 className="text-4xl lg:text-6xl font-semibold leading-tight tracking-tight text-nearblack mb-6 font-serif">
          {site.hero.headlineLine1}<br />
          {site.hero.headlineLine2}
        </h1>
        <p className="text-lg lg:text-xl text-[#8b8a87] mb-10 leading-relaxed">
          {site.hero.subtitle.split('\n').map((line, i) => (
            <React.Fragment key={i}>
              {line}
              <br />
            </React.Fragment>
          ))}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            variant="green"
            size="lg"
            className="min-w-[200px]"
          >
            <a href={site.hero.primaryCtaHref} target="_blank" rel="noopener noreferrer">
              {site.hero.primaryCtaLabel}
            </a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href={site.hero.secondaryCtaHref}>{site.hero.secondaryCtaLabel}</a>
          </Button>
        </div>
        <p className="mt-10 text-xs font-semibold tracking-wider uppercase text-[#8b8a87]">
          {site.trustCorner.split('\n').join(' ')} &nbsp;·&nbsp;
          {site.calmCorner.split('\n').join(' ')}
        </p>
      </div>
    </section>
  )
}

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

          <HeroPlaceholder />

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

'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { Lightbox, type LightboxImage } from './Lightbox'
import { links, profile } from '../data/profile'
import portrait from '../../imports/propic.jpg'

const profileLinks = [
  { label: 'Email', href: links.email },
  { label: 'Google Scholar', href: links.scholar },
  { label: 'GitHub', href: links.github },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'Kaggle', href: links.kaggle },
  { label: 'X', href: links.x },
]

const portraitImage: LightboxImage = {
  src: portrait,
  alt: `Portrait of ${profile.name}`,
  caption: profile.name,
}

export function HeroSection() {
  const [expanded, setExpanded] = useState<LightboxImage | null>(null)

  return (
    <section id="home" className="pt-12 pb-16 md:pt-20 md:pb-20">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-8 sm:flex-row-reverse sm:items-start sm:gap-10"
      >
        <div className="w-36 shrink-0 sm:w-40 md:w-44">
          <button
            type="button"
            onClick={() => setExpanded(portraitImage)}
            aria-label="Enlarge portrait"
            className="group block w-full cursor-zoom-in overflow-hidden rounded-full border border-rule bg-surface transition-colors duration-300 hover:border-rule-strong"
          >
            <ImageWithFallback
              src={portrait}
              alt={portraitImage.alt}
              className="aspect-square w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </button>
        </div>

        <div className="min-w-0">
          <h1 className="font-serif text-[2.5rem] font-medium leading-[1.08] tracking-tight text-ink md:text-[3.5rem]">
            {profile.name}
          </h1>

          <p className="mt-4 max-w-xl font-serif text-lg leading-snug text-ink-soft">
            {profile.role}
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            {profile.affiliation} · {profile.location}
          </p>

          <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            {profileLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="link-underline text-ink-soft"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 max-w-2xl font-serif text-[1.125rem] leading-[1.8] text-ink-soft"
      >
        I am a third-year undergraduate in Computer Science and Engineering at BUET, working across
        machine learning, natural language processing, and the security of learned systems. Much of
        my work concerns models that have to hold up outside the conditions they were built for —
        different data, a different language, or an adversary. Alongside research I spend a good deal
        of time on applied problems under short deadlines, and on the systems and engineering work
        that makes experiments reproducible. I am preparing applications for graduate study and am
        glad to hear from research groups working on related problems.
      </motion.p>

      <Lightbox image={expanded} onClose={() => setExpanded(null)} />
    </section>
  )
}

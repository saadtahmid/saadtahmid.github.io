'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  /** Optional one-line framing sentence under the heading. */
  intro?: string
  children: ReactNode
}

/**
 * Every section shares the same measure, rule, and entrance so the page reads as one document.
 */
export function Section({ id, title, intro, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-rule py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, margin: '-60px' }}
        className="grid gap-8 md:grid-cols-[10rem_1fr] md:gap-12"
      >
        <div>
          <h2 className="label-caps flex items-center gap-2 md:sticky md:top-24">
            <span className="hidden h-4 w-px bg-rule-strong md:inline-block" />
            {title}
          </h2>
        </div>

        <div>
          {intro && (
            <p className="mb-8 max-w-2xl font-serif text-[1.0625rem] leading-relaxed text-ink-muted">
              {intro}
            </p>
          )}
          {children}
        </div>
      </motion.div>
    </section>
  )
}

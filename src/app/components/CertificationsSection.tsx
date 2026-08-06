'use client'

import { ArrowUpRight } from 'lucide-react'
import { Section } from './Section'
import { links } from '../data/profile'

interface Certification {
  name: string
  issuer: string
  date: string
  meta?: string
  /** One entry per verifiable credential; the first doubles as the title link. */
  credentials: { label: string; url: string }[]
}

const certifications: Certification[] = [
  {
    name: 'AI+ Prompt Engineer Level 1™',
    issuer: 'AI CERTs™',
    date: 'Jun 2025',
    meta: 'Certificate 9b5374657686 · valid through Jun 2026',
    credentials: [{ label: 'Verify', url: 'https://verify.certs365.io/?=9b5374657686' }],
  },
  {
    name: 'Machine Learning Foundations',
    issuer: 'AWS Educate',
    date: '2024',
    credentials: [
      {
        label: 'Badge',
        url: 'https://www.credly.com/badges/6f5d1fc0-1a74-4b4a-abd8-55777ed7aece',
      },
    ],
  },
  {
    name: 'AI Agents Course',
    issuer: 'Hugging Face',
    date: '2024',
    credentials: [
      {
        label: 'Certificate',
        url: 'https://cdn-uploads.huggingface.co/production/uploads/noauth/JC7PhGNW27eug3nOdvlUn.webp',
      },
    ],
  },
  {
    // The MCP course and its automation unit were issued separately but are one programme.
    name: 'Model Context Protocol (MCP)',
    issuer: 'Hugging Face',
    date: '2024',
    meta: 'Core course and automation unit',
    credentials: [
      {
        label: 'Course',
        url: 'https://cdn-uploads.huggingface.co/production/uploads/noauth/e-dIqhPN7edjkFNaiuC6b.webp',
      },
      {
        label: 'MCP for Automation',
        url: 'https://cdn-uploads.huggingface.co/production/uploads/noauth/crIXjdN9drLpXFxrh_b-B.webp',
      },
    ],
  },
  {
    name: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    date: '2024',
    credentials: [
      {
        label: 'Certificate',
        url: 'https://www.freecodecamp.org/certification/saadtahmid/javascript-algorithms-and-data-structures',
      },
    ],
  },
  {
    name: 'Front End Development Libraries',
    issuer: 'freeCodeCamp',
    date: '2024',
    credentials: [
      {
        label: 'Certificate',
        url: 'https://www.freecodecamp.org/certification/saadtahmid/front-end-development-libraries',
      },
    ],
  },
  {
    name: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: '2024',
    credentials: [
      {
        label: 'Certificate',
        url: 'https://www.freecodecamp.org/certification/saadtahmid/responsive-web-design',
      },
    ],
  },
]

export function CertificationsSection() {
  return (
    <Section
      id="certifications"
      title="Certifications"
      intro="Completed programmes, each with a verification link."
    >
      <ul>
        {certifications.map((cert) => (
          <li
            key={cert.name}
            className="grid gap-1 border-b border-rule py-4 first:pt-0 sm:grid-cols-[8rem_1fr] sm:gap-6"
          >
            <span className="text-sm tabular-nums text-ink-faint">{cert.date}</span>

            <div>
              <a
                href={cert.credentials[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-baseline gap-1 font-serif text-[1.0625rem] leading-snug text-ink"
              >
                {cert.name}
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 self-center text-ink-faint" />
              </a>
              <p className="mt-1 text-sm text-ink-muted">
                {cert.issuer}
                {cert.meta ? ` · ${cert.meta}` : ''}
              </p>

              {/* Only worth listing separately when a programme has more than one credential. */}
              {cert.credentials.length > 1 && (
                <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
                  {cert.credentials.map(({ label, url }) => (
                    <a
                      key={url}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline inline-flex items-center gap-1 text-sm text-ink-soft"
                    >
                      {label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-6">
        <span className="text-sm text-ink-faint">Badges</span>
        <p className="text-[0.9375rem] text-ink-soft">
          Additional verified badges in cybersecurity, cloud, and machine learning are collected on{' '}
          <a
            href={links.credly}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-ink-soft"
          >
            Credly
          </a>
          .
        </p>
      </div>
    </Section>
  )
}

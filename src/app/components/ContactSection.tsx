'use client'

import { Section } from './Section'
import { links, profile } from '../data/profile'

const channels = [
  { label: 'Email', value: profile.email, href: links.email },
  { label: 'GitHub', value: 'github.com/saadtahmid', href: links.github },
  { label: 'LinkedIn', value: 'linkedin.com/in/saad-t-048071276', href: links.linkedin },
  { label: 'Kaggle', value: 'kaggle.com/saadtahmid', href: links.kaggle },
  { label: 'X', value: '@saadtahmid90', href: links.x },
  { label: 'Google Scholar', value: 'scholar.google.com/citations', href: links.scholar },
]

export function ContactSection() {
  return (
    <Section
      id="contact"
      title="Contact"
      intro="I am glad to hear from prospective collaborators, research groups, and anyone working on related problems. Email is the most reliable way to reach me."
    >
      <dl>
        {channels.map(({ label, value, href }) => (
          <div
            key={label}
            className="grid gap-1 border-b border-rule py-3.5 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[8rem_1fr] sm:gap-6"
          >
            <dt className="text-sm text-ink-faint">{label}</dt>
            <dd className="text-[0.9375rem]">
              {href ? (
                <a
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="link-underline text-ink-soft"
                >
                  {value}
                </a>
              ) : (
                <span className="text-ink-faint">{value}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

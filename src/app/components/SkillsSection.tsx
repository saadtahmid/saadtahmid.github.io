'use client'

import { Section } from './Section'

/**
 * Deliberately no proficiency bars: a plain grouped list is the convention on academic pages
 * and makes no claims that a percentage cannot support.
 */
const groups = [
  {
    label: 'Languages',
    items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    label: 'Machine Learning',
    items: ['PyTorch', 'scikit-learn', 'NumPy', 'pandas', 'Hugging Face', 'Prompt engineering'],
  },
  {
    label: 'Systems & Data',
    items: ['PostgreSQL', 'MongoDB', 'Linux', 'Git', 'Docker', 'REST APIs'],
  },
  {
    label: 'Web',
    items: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'HTML & CSS'],
  },
  {
    label: 'Foundations',
    items: [
      'Data structures',
      'Algorithms',
      'Object-oriented design',
      'Database systems',
      'Computer security',
    ],
  },
]

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-5">
        {groups.map(({ label, items }) => (
          <div
            key={label}
            className="grid gap-1 border-b border-rule pb-5 last:border-0 last:pb-0 sm:grid-cols-[9rem_1fr] sm:gap-6"
          >
            <dt className="text-sm text-ink-faint">{label}</dt>
            <dd className="text-[0.9375rem] leading-relaxed text-ink-soft">{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

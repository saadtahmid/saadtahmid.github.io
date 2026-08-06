'use client'

import { ArrowUpRight } from 'lucide-react'
import { Section } from './Section'

const projects = [
  {
    year: '2025',
    title: 'Blood Donation Management System',
    summary:
      'A full-stack platform coordinating donors, hospitals, and blood banks, with real-time inventory, role-based access control, and an analytics dashboard for emergency response.',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT'],
    resources: [
      { label: 'Live site', href: 'https://bloodbank-frontend-lake.vercel.app' },
      { label: 'Source', href: 'https://github.com/saadtahmid/bloodbank' },
    ],
  },
  {
    year: '2024',
    title: 'IPL Database',
    summary:
      'A desktop records system for Indian Premier League data: a normalised relational schema, an object-oriented domain model, and a JavaFX interface for querying player, team, and match statistics.',
    stack: ['Java', 'JavaFX', 'Relational design'],
    resources: [{ label: 'Source', href: 'https://github.com/saadtahmid/IPL_DATABASE' }],
  },
  {
    year: '2023',
    title: 'Chrome Dino in C',
    summary:
      'A reimplementation of the Chrome offline runner written in C, covering the frame loop, collision detection, procedural obstacle generation, and manual memory management for console rendering.',
    stack: ['C', 'Console graphics', 'Memory management'],
    resources: [{ label: 'Source', href: 'https://github.com/saadtahmid/chrome-dino' }],
  },
]

export function ProjectsSection() {
  return (
    <Section
      id="projects"
      title="Projects"
      intro="Independent and coursework projects, ordered most recent first. Each was built end to end, from data model to interface."
    >
      <ul className="space-y-4">
        {projects.map((project) => (
          <li
            key={project.title}
            className="group rounded-lg border border-rule bg-surface p-6 transition-all duration-300 hover:border-rule-strong hover:shadow-[0_2px_16px_rgba(0,0,0,0.04)] md:p-7"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-[1.1875rem] font-medium leading-snug text-ink transition-colors group-hover:text-accent">
                {project.title}
              </h3>
              <span className="text-xs tabular-nums text-ink-faint">{project.year}</span>
            </div>

            <p className="mt-3 max-w-2xl font-serif text-[1.0625rem] leading-[1.75] text-ink-soft">
              {project.summary}
            </p>

            <p className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-rule px-3 py-1 text-xs text-ink-muted"
                >
                  {item}
                </span>
              ))}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              {project.resources.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1 text-sm text-ink-soft"
                >
                  {label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

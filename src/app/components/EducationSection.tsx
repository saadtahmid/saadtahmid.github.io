'use client'

import { Section } from './Section'

const education = [
  {
    session: '2022 — Present',
    degree: 'B.Sc. in Computer Science and Engineering',
    institution: 'Bangladesh University of Engineering and Technology (BUET)',
    location: 'Dhaka, Bangladesh',
    result: 'CGPA 3.98 / 4.00',
    notes: [
      'Currently in Level 3, Term II.',
      'University Merit Scholarship for the January 2025, January 2024, and July 2023 sessions.',
      "Dean's List for both 1st and 2nd year.",
    ],
  },
  {
    session: '2020 — 2022',
    degree: 'Higher Secondary Certificate (Science)',
    institution: 'Cumilla Cadet College',
    location: 'Cumilla, Bangladesh',
    result: 'GPA 5.00 / 5.00',
    notes: [
      'Full marks in Mathematics and Physics.',
      'Dining Hall and Mosque Prefect.',
      'Talentpool Government Scholarship.',
    ],
  },
  {
    session: '2018 — 2020',
    degree: 'Secondary School Certificate',
    institution: 'Cumilla Cadet College',
    location: 'Cumilla, Bangladesh',
    result: 'GPA 5.00 / 5.00',
    notes: ['Government Scholarship.'],
  },
]

/**
 * Grouped by subject rather than by term: a reader scanning for background wants to know which
 * areas are covered, not which semester each course fell in. Coursework covers completed terms
 * through Level 3 Term I.
 */
const coursework = [
  {
    area: 'Algorithms & Theory',
    courses: [
      'Data Structures and Algorithms I & II',
      'Discrete Mathematics',
      'Theory of Computation',
      'Mathematics for Computing and Data Science',
    ],
  },
  {
    area: 'Systems',
    courses: [
      'Operating Systems',
      'Compilers',
      'Computer Architecture',
      'Digital Logic Design',
      'Microprocessors, Microcontrollers and Embedded Systems',
    ],
  },
  {
    area: 'Data & Intelligence',
    courses: [
      'Artificial Intelligence',
      'Database Systems',
      'Probability and Statistics',
      'Signals and Linear Systems',
    ],
  },
  {
    area: 'Software & Programming',
    courses: [
      'Structured Programming (C)',
      'Object Oriented Programming',
      'Software Engineering',
      'Technical Writing and Presentation',
    ],
  },
  {
    area: 'Mathematics & Basic Sciences',
    courses: [
      'Calculus I and Advanced Calculus',
      'Linear Algebra',
      'Electrical Engineering and Electronic Circuits',
      'Physics and Chemistry',
    ],
  },
]

export function EducationSection() {
  return (
    <Section id="education" title="Education">
      <ol>
        {education.map((item) => (
          <li
            key={item.degree}
            className="grid gap-2 border-b border-rule py-6 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[8rem_1fr] sm:gap-6"
          >
            <span className="text-sm tabular-nums text-ink-faint">{item.session}</span>

            <div>
              <h3 className="font-serif text-[1.125rem] leading-snug text-ink">{item.degree}</h3>
              <p className="mt-1 text-sm text-ink-soft">{item.institution}</p>
              <p className="mt-0.5 text-sm text-ink-muted">
                {item.location} · {item.result}
              </p>

              <ul className="mt-3 space-y-1.5">
                {item.notes.map((note) => (
                  <li
                    key={note}
                    className="relative pl-4 text-sm leading-relaxed text-ink-muted before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-rule-strong"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12">
        <h3 className="label-caps mb-1">Selected Coursework</h3>
        <p className="mb-5 text-sm text-ink-muted">
          Core CSE curriculum through Level 3, Term I, with sessional laboratory work alongside each
          theory course.
        </p>
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {coursework.map(({ area, courses }) => (
            <div key={area}>
              <dt className="font-serif text-[1.0625rem] text-ink">{area}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {courses.join(' · ')}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

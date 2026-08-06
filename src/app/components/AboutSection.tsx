'use client'

import { Section } from './Section'

/** Areas rather than artefacts — the concrete work is listed under Research and Competitions. */
/** Areas rather than artefacts — the concrete work is listed under Research and Competitions. */
const interests = [
  {
    title: 'Reasoning in Language Models',
    detail:
      'How prompting, decoding, and tool use shape what a model can reliably work out, and how far they substitute for scale.',
  },
  {
    title: 'Low-Resource Language Technology',
    detail:
      'Under-served languages, where data scarcity makes curation and evaluation as consequential as modelling.',
  },
  {
    title: 'Robustness & Generalisation',
    detail:
      'How models behave under distribution shift, and what benchmark performance does and does not predict.',
  },
  {
    title: 'Machine Learning for Security',
    detail:
      'Learned systems in adversarial settings, and the security of the models and pipelines around them.',
  },
  {
    title: 'Systems & Data Engineering',
    detail:
      'Low-level programming, data modelling, and tooling — the substrate research prototypes are built on.',
  },
]

export function AboutSection() {
  return (
    <Section id="about" title="About">
      {/* Deliberately general: named papers, events, and results live in their own sections. */}
      <div className="max-w-2xl space-y-5 font-serif text-[1.0625rem] leading-[1.8] text-ink-soft">
        <p>
          I am reading for a B.Sc. in Computer Science and Engineering at BUET, where the curriculum
          has taken me through algorithms and the theory of computation, operating systems,
          compilers, computer architecture, databases, and artificial intelligence. I came to
          research through implementation rather than theory — low-level programming, data modelling,
          and full-stack systems — and that order still shapes how I approach a problem: build the
          thing, watch where it fails, then ask why.
        </p>
        <p>
          My research interests sit in machine learning and natural language processing, with a
          particular concern for models that are asked to work outside the conditions they were built
          for: a language with little data behind it, a dataset drawn from a different population, or
          a user who is actively adversarial. I have worked on reasoning and generation with language
          models, on classical and deep learning approaches to classification and regression, on
          speech and multimodal data, and on the security side of learned systems. Across all of it I
          care most about evaluation that is honest about what a model has actually learned.
        </p>
        <p>
          A good deal of that experience has come from national datathons, hackathons, and
          capture-the-flag competitions, which reward the same things research does but compress them
          — unfamiliar data, a short deadline, and a result you have to be able to defend. I try to
          keep the resulting work legible and reproducible, so experiment tooling, documentation, and
          write-ups get as much attention from me as the models themselves.
        </p>
      </div>

      <div className="mt-12">
        <h3 className="label-caps mb-5">Research Interests</h3>
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {interests.map(({ title, detail }) => (
            <div key={title}>
              <dt className="font-serif text-[1.0625rem] text-ink">{title}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

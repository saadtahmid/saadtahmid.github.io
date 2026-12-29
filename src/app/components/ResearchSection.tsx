'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Section } from './Section'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { Lightbox, type LightboxImage } from './Lightbox'
import { links, profile, publications } from '../data/profile'
import nsyssCeremony from '../../imports/Nsys_prize_receiving.jpeg'
import nsyssCertificate from '../../imports/Nsys_poster_certificate.jpg'

/**
 * The certificate scan stores upright pixels alongside an EXIF orientation of 6, which browsers
 * would otherwise honour and rotate the page onto its side — hence ignoreExifOrientation.
 */
const awardPhotos: LightboxImage[] = [
  {
    src: nsyssCeremony,
    alt: 'Saad Tahmid receiving the Champion Student Poster Award at NSysS 2025 in Sylhet, Bangladesh',
    caption: 'Champion Student Poster Award, NSysS 2025 — Sylhet, December 2025.',
  },
  {
    src: nsyssCertificate,
    alt: 'Champion Student Poster Award certificate from the 12th NSysS 2025 conference',
    caption: 'NSysS 2025 award certificate, signed by the General Co-Chair, CSE, BUET.',
    ignoreExifOrientation: true,
  },
]

/** Academic honours only; competition placements live in their own section. */
const honours = [
  {
    year: '2025',
    title: 'Champion Student Poster Award — NSysS 2025',
    detail:
      '12th International Conference on Next-generation Computing, Communication, Systems and Security, Sylhet.',
  },
  {
    year: '2023–25',
    title: 'University Merit Scholarship',
    detail:
      'Bangladesh University of Engineering and Technology. Awarded for the January 2025, January 2024, and July 2023 sessions.',
  },
  {
    year: '2024–25',
    title: "Dean's List",
    detail:
      'Bangladesh University of Engineering and Technology — awarded for both 1st and 2nd year.',
  },
  {
    year: '2020',
    title: 'Talentpool Government Scholarship (HSC)',
    detail: 'National merit scholarship on higher secondary results.',
  },
  {
    year: '2018',
    title: 'Government Scholarship (SSC)',
    detail: 'National merit scholarship on secondary results.',
  },
]

export function ResearchSection() {
  const [expanded, setExpanded] = useState<LightboxImage | null>(null)

  return (
    <Section
      id="research"
      title="Research"
      intro="Selected research activity, in-progress work, and academic recognition. A complete and current publication list is maintained on Google Scholar."
    >
      <div>
        <h3 className="label-caps mb-5">Publications & Preprints</h3>

        <ol className="space-y-8">
          {publications.map((paper) => (
            <li key={paper.title} className="grid gap-2 sm:grid-cols-[5.5rem_1fr] sm:gap-6">
              <div className="sm:text-right">
                <span className="text-sm tabular-nums text-ink-faint">{paper.year}</span>
                <span className="label-caps ml-3 text-[0.6875rem] sm:ml-0 sm:block sm:pt-0.5">
                  {paper.type}
                </span>
              </div>

              <div>
                <h4 className="max-w-2xl font-serif text-[1.1875rem] leading-snug text-ink">
                  {paper.resources.length > 0 ? (
                    <a
                      href={paper.resources[0].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-accent"
                    >
                      {paper.title}
                    </a>
                  ) : (
                    paper.title
                  )}
                </h4>

                <p className="mt-2 text-sm text-ink-soft">
                  {paper.authors.map((author, i) => (
                    <span key={author}>
                      {i > 0 && ', '}
                      {/* The page owner is emphasised, as is conventional in a publication list. */}
                      {author === profile.name ? (
                        <span className="text-ink underline decoration-rule-strong decoration-1 underline-offset-2">
                          {author}
                        </span>
                      ) : (
                        author
                      )}
                    </span>
                  ))}
                </p>

                <p className="mt-1 text-sm italic text-ink-muted">{paper.venue}</p>
                {paper.note && <p className="mt-0.5 text-sm text-ink-muted">{paper.note}</p>}

                <p className="mt-3 max-w-2xl font-serif text-[1.0625rem] leading-[1.75] text-ink-soft">
                  {paper.abstract}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                  {paper.resources.map(({ label, href }) => (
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
              </div>
            </li>
          ))}
        </ol>

        <a
          href={links.scholar}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline mt-8 inline-flex items-center gap-1 text-sm text-ink-soft"
        >
          Full list on Google Scholar
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-12">
        <h3 className="label-caps mb-4">Honours & Awards</h3>
        <ul>
          {honours.map(({ year, title, detail }) => (
            <li
              key={title}
              className="grid gap-1 border-b border-rule py-4 last:border-0 sm:grid-cols-[4rem_1fr] sm:gap-6"
            >
              <span className="text-sm tabular-nums text-ink-faint">{year}</span>
              <div>
                <p className="font-serif text-[1.0625rem] leading-snug text-ink">{title}</p>
                <p className="mt-1 text-sm text-ink-muted">{detail}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {awardPhotos.map((photo) => (
            <figure key={photo.caption}>
              <button
                type="button"
                onClick={() => setExpanded(photo)}
                aria-label={`Enlarge image: ${photo.caption}`}
                className="group block w-full cursor-zoom-in overflow-hidden rounded-sm border border-rule"
              >
                <ImageWithFallback
                  src={photo.src}
                  alt={photo.alt}
                  className={`aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] ${
                    photo.ignoreExifOrientation ? '[image-orientation:none]' : ''
                  }`}
                />
              </button>
              <figcaption className="mt-2 text-[0.8125rem] leading-relaxed text-ink-faint">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <Lightbox image={expanded} onClose={() => setExpanded(null)} />
    </Section>
  )
}

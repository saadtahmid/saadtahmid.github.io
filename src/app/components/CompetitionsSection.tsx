'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Section } from './Section'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { Lightbox, type LightboxImage } from './Lightbox'
import { links as profileLinks } from '../data/profile'
import dlSprintCeremony from '../../imports/buet_prize_receiving.jpg'
import dlSprintCertificate from '../../imports/BUET_rising_certificate.jpg'
import ictFestCeremony from '../../imports/IUT_prize_receiving.JPG'
import ictFestCertificate from '../../imports/IUT_certificate.jpg'

/**
 * Grouped by track rather than by year: four datathons, two capture-the-flag finals and a
 * hackathon read as a much shorter list this way than as a single flat chronology.
 */
interface Entry {
  placement: string
  event: string
  /** One line on what the shared task actually asked for. */
  task?: string
  detail: string
  links?: { label: string; href: string }[]
}

const tracks: { name: string; entries: Entry[] }[] = [
  {
    name: 'Datathons & Machine Learning',
    entries: [
      {
        placement: 'First runner-up',
        event: 'Datathon, IUT 12th ICT Fest',
        task: 'অলীকবচন — detecting hallucinated, factually unsupported spans in Bengali large language model output.',
        detail: 'Team ReActive. IUT Computer Society, Dhaka, July 2026.',
        links: [
          {
            label: 'Kaggle',
            href: 'https://www.kaggle.com/competitions/bengali-hallucination',
          },
        ],
      },
      {
        placement: 'Finalist',
        event: 'Datathon, DL Sprint 4.0 — BUET CSE Fest',
        task: 'Two Bengali speech tasks: transcribing long-form audio, and diarizing recordings by speaker.',
        detail: 'Bangladesh University of Engineering and Technology, Dhaka, 2026.',
        links: [
          {
            label: 'Speech recognition',
            href: 'https://www.kaggle.com/competitions/dl-sprint-4-0-bengali-long-form-speech-recognition',
          },
          {
            label: 'Speaker diarization',
            href: 'https://www.kaggle.com/competitions/dl-sprint-4-0-bengali-speaker-diarization-challenge',
          },
        ],
      },
      {
        placement: 'Finalist',
        event: 'Datathon, BitFest — 3rd KUET CSE National Fest',
        // Ran as a private Kaggle competition, so there is no public page to link.
        task: 'Regressing a continuous match score between a candidate profile and a set of job requirements.',
        detail: 'Khulna University of Engineering and Technology, Khulna, 2025.',
      },
      {
        placement: 'Finalist',
        event: 'Datathon, CUET CSE Fest',
        // Also a private competition; no public link.
        task: 'Poli Meme Decode — multimodal classification of political memes over image and Bengali text.',
        detail: 'Chittagong University of Engineering and Technology, Chattogram, 2025.',
      },
      {
        placement: 'BUET Rising Team Award',
        event: 'Datathon, DL Sprint 3.0 — BUET CSE Fest',
        task: 'Bengali AI Math Olympiad — solving Bengali-language olympiad mathematics problems end to end.',
        detail: 'Team Noodles, for the Bengali mathematical reasoning system, 2024.',
        links: [{ label: 'Kaggle', href: 'https://www.kaggle.com/competitions/dlsprint3' }],
      },
    ],
  },
  {
    name: 'Capture The Flag',
    entries: [
      {
        placement: 'Finalist',
        event: 'Capture The Flag, BUET CSE Fest',
        detail: 'Bangladesh University of Engineering and Technology, Dhaka, 2026.',
      },
      {
        placement: 'Finalist',
        event: 'Capture The Flag, NSUCEC Cybernauts',
        detail:
          'North South University Computer & Engineering Club, presented by bKash and powered by Global Brand PLC, 2026.',
      },
    ],
  },
  {
    name: 'Hackathons',
    entries: [
      {
        placement: 'Finalist',
        event: 'HackTheAI — Inter-University Hackathon',
        detail:
          'Department of CSE, Green University of Bangladesh, powered by SmythOS, 2025.',
      },
    ],
  },
]

/**
 * Both certificate scans store upright pixels alongside an EXIF orientation of 6, which browsers
 * would otherwise honour and rotate the page onto its side — hence ignoreExifOrientation.
 */
const photos: LightboxImage[] = [
  {
    src: ictFestCeremony,
    alt: 'Team ReActive receiving the first runner-up prize in the Datathon at IUT 12th ICT Fest 2026',
    caption: 'Datathon first runner-up with Team ReActive, IUT 12th ICT Fest — July 2026.',
  },
  {
    src: ictFestCertificate,
    alt: 'Certificate of achievement for first runner-up in the Datathon at IUT 12th ICT Fest 2026',
    caption: 'ICT Fest 2026 certificate of achievement, issued by the IUT Computer Society.',
    ignoreExifOrientation: true,
  },
  {
    src: dlSprintCeremony,
    alt: 'Team Noodles receiving the BUET Rising Team Award at DL Sprint 3.0, BUET CSE Fest 2024',
    caption: 'BUET Rising Team Award with team Noodles, DL Sprint 3.0 — BUET CSE Fest 2024.',
  },
  {
    src: dlSprintCertificate,
    alt: 'Certificate of appreciation for the BUET Rising Team Award at DL Sprint 3.0',
    caption: 'DL Sprint 3.0 certificate of appreciation, BUET CSE Fest 2024.',
    ignoreExifOrientation: true,
  },
]

export function CompetitionsSection() {
  const [expanded, setExpanded] = useState<LightboxImage | null>(null)

  return (
    <Section
      id="competitions"
      title="Competitions"
      intro="National datathons, capture-the-flag events, and hackathons, most of them worked on as part of a small team under a deadline."
    >
      <div className="space-y-10">
        {tracks.map((track) => (
          <div key={track.name}>
            <h3 className="label-caps mb-3">{track.name}</h3>
            <ul>
              {track.entries.map(({ placement, event, task, detail, links }) => (
                <li
                  key={event}
                  className="grid gap-1 border-b border-rule py-3.5 last:border-0 sm:grid-cols-[9rem_1fr] sm:gap-6"
                >
                  <span className="text-sm text-ink-faint">{placement}</span>
                  <div>
                    <p className="font-serif text-[1.0625rem] leading-snug text-ink">{event}</p>
                    {task && (
                      <p className="mt-1 max-w-2xl font-serif text-[1rem] leading-relaxed text-ink-soft">
                        {task}
                      </p>
                    )}
                    <p className="mt-1 text-sm text-ink-muted">{detail}</p>
                    {links && (
                      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
                        {links.map(({ label, href }) => (
                          <a
                            key={href}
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
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <a
        href={profileLinks.kaggle}
        target="_blank"
        rel="noopener noreferrer"
        className="link-underline mt-8 inline-flex items-center gap-1 text-sm text-ink-soft"
      >
        Kaggle profile
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {photos.map((photo) => (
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

      <Lightbox image={expanded} onClose={() => setExpanded(null)} />
    </Section>
  )
}

'use client'

import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-rule py-10">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-ink-faint">
          © {new Date().getFullYear()} {profile.name}. Last updated August 2026.
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-rule text-ink-muted transition-colors hover:border-rule-strong hover:bg-accent-soft hover:text-ink"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  )
}

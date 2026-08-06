'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'

export interface LightboxImage {
  src: string
  alt: string
  caption: string
  /** Set when the file carries misleading EXIF rotation that browsers would otherwise apply. */
  ignoreExifOrientation?: boolean
}

interface LightboxProps {
  image: LightboxImage | null
  onClose: () => void
}

export function Lightbox({ image, onClose }: LightboxProps) {
  useEffect(() => {
    if (!image) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    // Prevent the page behind the overlay from scrolling while it is open.
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [image, onClose])

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-paper/95 p-6 backdrop-blur-sm md:p-10"
        >
          <button
            onClick={onClose}
            aria-label="Close image"
            className="absolute right-5 top-5 text-ink-muted transition-colors hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>

          <motion.img
            src={image.src}
            alt={image.alt}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className={`max-h-[80vh] max-w-full border border-rule object-contain shadow-sm ${
              image.ignoreExifOrientation ? '[image-orientation:none]' : ''
            }`}
          />

          <p className="max-w-xl text-center text-[0.8125rem] leading-relaxed text-ink-muted">
            {image.caption}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

"use client"

import { useEffect, useRef } from "react"

type Props = {
  src: string
  poster: string
  label: string
  className?: string
}

/** Keep the poster and manual playback available when reduced motion is requested. */
export default function CaseStudyVideo({ src, poster, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

    const applyPreference = () => {
      if (reducedMotion.matches) {
        video.pause()
      } else {
        // Autoplay may be blocked by the browser. Controls and poster still work.
        void video.play().catch(() => {})
      }
    }

    applyPreference()
    reducedMotion.addEventListener("change", applyPreference)
    return () => {
      reducedMotion.removeEventListener("change", applyPreference)
      video.pause()
    }
  }, [])

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      className={className}
      controls
      preload="none"
      loop
      muted
      playsInline
    >
      متصفحك لا يدعم عرض الفيديو.
    </video>
  )
}

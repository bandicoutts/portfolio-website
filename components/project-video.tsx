'use client'

import { useEffect, useRef } from 'react'

interface ProjectVideoProps {
  mp4: string
  webm: string
  poster: string
}

/**
 * Muted, looping product demo inside the project frame.
 *
 * Plays only while in view and only when the visitor has not asked for
 * reduced motion; otherwise the poster frame stays visible.
 */
export function ProjectVideo({ mp4, webm, poster }: ProjectVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let inView = true

    const sync = () => {
      if (motionQuery.matches || !inView) {
        video.pause()
      } else {
        const play = video.play()
        if (play) play.catch(() => {})
      }
    }

    let observer: IntersectionObserver | undefined
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        entries => {
          inView = entries.some(entry => entry.isIntersecting)
          sync()
        },
        { threshold: 0.25 }
      )
      observer.observe(video)
    }

    motionQuery.addEventListener('change', sync)
    sync()

    return () => {
      observer?.disconnect()
      motionQuery.removeEventListener('change', sync)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      width={1280}
      height={720}
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={mp4} type="video/mp4" />
      <source src={webm} type="video/webm" />
    </video>
  )
}

'use client'

import { useEffect, useRef, useState } from 'react'

interface ProjectVideoProps {
  mp4: string
  webm: string
  poster: string
  href: string
  linkLabel: string
}

/**
 * Muted, looping product demo inside the project frame.
 *
 * Plays only while in view and only when the visitor has not asked for
 * reduced motion; otherwise the poster frame stays visible. A visible
 * Play/Pause control lets anyone stop or start it explicitly, and an
 * explicit Play still works under reduced motion.
 */
export function ProjectVideo({ mp4, webm, poster, href, linkLabel }: ProjectVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const overrideRef = useRef<'play' | 'pause' | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let inView = !('IntersectionObserver' in window)

    const sync = () => {
      const shouldPlay =
        inView &&
        (overrideRef.current === 'play' ||
          (overrideRef.current !== 'pause' && !motionQuery.matches))
      if (shouldPlay) {
        const play = video.play()
        if (play) play.catch(() => {})
      } else {
        video.pause()
      }
    }

    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    video.addEventListener('play', onPlay)
    video.addEventListener('pause', onPause)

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
      video.removeEventListener('play', onPlay)
      video.removeEventListener('pause', onPause)
    }
  }, [])

  const toggle = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      overrideRef.current = 'play'
      const play = video.play()
      if (play) play.catch(() => {})
    } else {
      overrideRef.current = 'pause'
      video.pause()
    }
  }

  return (
    <div className="project-video">
      <a
        className="project-video-link"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={linkLabel}
      >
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
      </a>
      <button
        type="button"
        className="project-video-toggle"
        onClick={toggle}
        aria-label={isPlaying ? 'Pause Halve demo video' : 'Play Halve demo video'}
      >
        {isPlaying ? (
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <rect x="2" y="1.5" width="3" height="9" rx="1" />
            <rect x="7" y="1.5" width="3" height="9" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M3 1.6v8.8a.5.5 0 0 0 .77.42l6.9-4.4a.5.5 0 0 0 0-.84L3.77 1.18A.5.5 0 0 0 3 1.6Z" />
          </svg>
        )}
        <span aria-hidden="true">{isPlaying ? 'Pause' : 'Play'}</span>
      </button>
    </div>
  )
}

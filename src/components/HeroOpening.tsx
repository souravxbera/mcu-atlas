import { useEffect, useRef } from 'react'

const OPENING_SRC = '/Marvel%20Opening%20Theme1.mp4'
const START_SECONDS = 3

export function HeroOpening() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.removeAttribute('autoplay')
      return
    }
    const playFromStart = () => {
      if (video.currentTime < START_SECONDS) video.currentTime = START_SECONDS
      void video.play().catch(() => undefined)
    }
    if (video.readyState >= 1) playFromStart()
    else video.addEventListener('loadedmetadata', playFromStart, { once: true })
    return () => video.removeEventListener('loadedmetadata', playFromStart)
  }, [])

  return (
    <div className="hero-video" aria-hidden="true">
      <video
        ref={videoRef}
        src={OPENING_SRC}
        autoPlay
        muted
        playsInline
        preload="auto"
        tabIndex={-1}
        onEnded={(event) => {
          const video = event.currentTarget
          video.currentTime = START_SECONDS
          void video.play().catch(() => undefined)
        }}
      />
    </div>
  )
}

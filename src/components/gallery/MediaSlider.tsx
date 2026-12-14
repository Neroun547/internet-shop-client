import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react"
import type { GalleryMedia } from "@/types/gallery"

interface MediaSliderProps {
  media: GalleryMedia[]
  alt: string
  // Slide to show first.
  startIndex?: number
  // "card": light background, arrows show on hover (desktop). "fullscreen": dark, arrows always shown.
  variant?: "card" | "fullscreen"
  // Called with the slide index when a photo is clicked (e.g. to open it full screen).
  onImageClick?: (index: number) => void
  autoFocus?: boolean
  className?: string
}

// Swipeable slider (CSS scroll-snap) over photos and videos: arrows, ←/→ keys when focused,
// "2 / 5" counter and dots. A video pauses when the user slides away from it.
export default function MediaSlider({
  media,
  alt,
  startIndex = 0,
  variant = "card",
  onImageClick,
  autoFocus = false,
  className = "",
}: MediaSliderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const [index, setIndex] = useState(startIndex)
  // Slide an arrow/dot/key is scrolling to; scroll positions on the way there are ignored,
  // so quick repeated clicks move one slide each.
  const targetRef = useRef<number | null>(null)
  const hasMany = media.length > 1
  const dark = variant === "fullscreen"
  // Lift the dots above the native video controls on a video slide.
  const onVideo = media[index]?.kind === "video"

  // Open on startIndex without animation.
  useLayoutEffect(() => {
    const track = trackRef.current
    if (track && startIndex > 0) track.scrollLeft = startIndex * track.clientWidth
    if (autoFocus) rootRef.current?.focus()
    // Only on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (video && i !== index && !video.paused) video.pause()
    })
  }, [index])

  function goTo(i: number) {
    const track = trackRef.current
    if (!track) return
    const next = (i + media.length) % media.length
    targetRef.current = next
    setIndex(next)
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" })
  }

  function handleScroll() {
    const track = trackRef.current
    if (!track) return
    const current = Math.round(track.scrollLeft / track.clientWidth)
    if (targetRef.current !== null) {
      if (current !== targetRef.current) return
      targetRef.current = null
    }
    setIndex(current)
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (!hasMany) return
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      goTo(index - 1)
    } else if (e.key === "ArrowRight") {
      e.preventDefault()
      goTo(index + 1)
    }
  }

  return (
    <div
      ref={rootRef}
      tabIndex={hasMany ? 0 : undefined}
      onKeyDown={handleKeyDown}
      role="region"
      aria-roledescription="слайдер"
      aria-label={alt}
      className={`group relative outline-none focus-visible:ring-2 focus-visible:ring-brand ${dark ? "" : "bg-white"} ${className}`}
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        // A swipe takes over from an unfinished arrow scroll.
        onPointerDown={() => (targetRef.current = null)}
        className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {media.map((item, i) => (
          <div
            key={item.url}
            aria-roledescription="слайд"
            aria-label={`${i + 1} з ${media.length}`}
            className="flex h-full w-full shrink-0 snap-center items-center justify-center"
          >
            {item.kind === "video" ? (
              <video
                ref={(el) => {
                  videoRefs.current[i] = el
                }}
                src={item.url}
                controls
                preload="metadata"
                playsInline
                className={`max-h-full max-w-full ${dark ? "" : "h-full w-full bg-black object-contain"}`}
              >
                Ваш браузер не підтримує відтворення відео.
              </video>
            ) : onImageClick ? (
              <button
                type="button"
                onClick={() => onImageClick(i)}
                aria-label={`Відкрити фото ${i + 1} на весь екран`}
                className="h-full w-full cursor-zoom-in"
              >
                <img src={item.url} alt={`${alt}, фото ${i + 1}`} loading="lazy" draggable={false} className="h-full w-full object-contain" />
              </button>
            ) : (
              <img
                src={item.url}
                alt={`${alt}, фото ${i + 1}`}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-contain"
              />
            )}
          </div>
        ))}
      </div>

      {hasMany && (
        <>
          <SliderArrow direction="prev" dark={dark} onClick={() => goTo(index - 1)} />
          <SliderArrow direction="next" dark={dark} onClick={() => goTo(index + 1)} />
          <span
            aria-live="polite"
            className={`pointer-events-none absolute top-2 ${dark ? "left-3" : "right-2"} rounded-full bg-black/60 px-2 py-0.5 text-xs text-white`}
          >
            {index + 1} / {media.length}
          </span>
          {media.length <= 10 && (
            <div className={`absolute inset-x-0 flex justify-center gap-1.5 ${onVideo ? "bottom-16" : dark ? "bottom-4" : "bottom-2"} pointer-events-none`}>
              {media.map((item, i) => (
                <button
                  key={item.url}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Слайд ${i + 1}`}
                  aria-current={i === index}
                  className={`pointer-events-auto h-2 w-2 rounded-full shadow transition-colors ${i === index ? (dark ? "bg-white" : "bg-black") : (dark ? "bg-white/40" : "bg-black/25")}`}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

function SliderArrow({ direction, dark, onClick }: { direction: "prev" | "next"; dark: boolean; onClick: () => void }) {
  const isPrev = direction === "prev"
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrev ? "Попередній слайд" : "Наступний слайд"}
      className={`absolute top-1/2 -translate-y-1/2 ${isPrev ? "left-2" : "right-2"} rounded-full bg-white/80 text-black shadow transition-opacity hover:bg-white ${dark ? "p-2" : "p-1 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"}`}
    >
      <svg viewBox="0 0 24 24" className={dark ? "h-6 w-6" : "h-5 w-5"} fill="currentColor" aria-hidden="true">
        <path d={isPrev ? "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" : "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"} />
      </svg>
    </button>
  )
}

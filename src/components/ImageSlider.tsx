import { useRef, useState } from "react"

interface ImageSliderProps {
  images: string[]
  alt: string
  className?: string
}

// Swipeable image slider (CSS scroll-snap) with arrows and dots.
export default function ImageSlider({ images, alt, className = "" }: ImageSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  function goTo(i: number) {
    const track = trackRef.current
    if (!track) return
    const next = (i + images.length) % images.length
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" })
  }

  function handleScroll() {
    const track = trackRef.current
    if (!track) return
    setIndex(Math.round(track.scrollLeft / track.clientWidth))
  }

  if (images.length === 0) {
    return (
      <div className={`flex items-center justify-center bg-gray-100 text-sm text-gray-400 ${className}`}>
        Немає фото
      </div>
    )
  }

  return (
    <div className={`group relative ${className}`}>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${alt}, фото ${i + 1}`}
            loading="lazy"
            draggable={false}
            className="h-full w-full shrink-0 snap-center object-contain"
          />
        ))}
      </div>

      {images.length > 1 && (
        <>
          <SliderArrow direction="prev" onClick={() => goTo(index - 1)} />
          <SliderArrow direction="next" onClick={() => goTo(index + 1)} />
          <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1.5">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Фото ${i + 1}`}
                aria-current={i === index}
                className={`h-2 w-2 rounded-full transition-colors ${i === index ? "bg-black" : "bg-black/25"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function SliderArrow({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  const isPrev = direction === "prev"
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrev ? "Попереднє фото" : "Наступне фото"}
      className={`absolute top-1/2 -translate-y-1/2 ${isPrev ? "left-1" : "right-1"} rounded-full bg-white/80 p-1 shadow transition-opacity hover:bg-white md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d={isPrev ? "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" : "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"} />
      </svg>
    </button>
  )
}

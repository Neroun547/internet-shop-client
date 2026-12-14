import { useEffect } from "react"
import type { GalleryMedia } from "@/types/gallery"
import MediaSlider from "./MediaSlider"

interface MediaLightboxProps {
  media: GalleryMedia[]
  alt: string
  startIndex: number
  onClose: () => void
}

// Full-screen viewer over all photos and videos of one publication.
// Esc or the close button closes it; ←/→ and swipes switch slides.
export default function MediaLightbox({ media, alt, startIndex, onClose }: MediaLightboxProps) {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKey)
    // Keep the page under the viewer from scrolling.
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", handleKey)
      document.body.style.overflow = overflow
    }
  }, [onClose])

  return (
    <div role="dialog" aria-modal="true" aria-label={alt} className="fixed inset-0 z-50 bg-black/70">
      <MediaSlider media={media} alt={alt} startIndex={startIndex} variant="fullscreen" autoFocus className="h-full w-full" />
      <button
        type="button"
        aria-label="Закрити"
        onClick={onClose}
        className="absolute top-3 right-3 rounded-full bg-white/80 p-2 text-black shadow hover:bg-white"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" />
        </svg>
      </button>
    </div>
  )
}

import type { GalleryPublication } from "@/types/gallery"
import MediaSlider from "./MediaSlider"

interface GalleryCardProps {
  publication: GalleryPublication
  // Called with the slide index when a photo is clicked (opens the publication full screen).
  onOpenMedia: (index: number) => void
}

// Gallery publication card: slider over its photos and videos, then the texts.
export default function GalleryCard({ publication, onOpenMedia }: GalleryCardProps) {
  const { name, theme, description, media } = publication

  return (
    <article className="mx-auto flex w-full max-w-86 flex-col overflow-hidden rounded-lg bg-gray-50 shadow transition-shadow hover:shadow-lg">
      <MediaSlider media={media} alt={name} onImageClick={onOpenMedia} className="h-72" />

      <div className="flex flex-1 flex-col gap-1 px-4 pt-3 pb-4">
        <h3 className="text-lg font-medium">{name}</h3>
        {theme && <p className="text-sm text-gray-500">{theme}</p>}
        {description && <p className="mt-1 text-sm whitespace-pre-line text-gray-700">{description}</p>}
      </div>
    </article>
  )
}

import { useCallback, useState } from "react"
import { GALLERY_PAGE_SIZE, getGalleryPublications, loadMoreGalleryPublications } from "@/api/gallery"
import GalleryCard from "@/components/gallery/GalleryCard"
import MediaLightbox from "@/components/gallery/MediaLightbox"
import LoadingMore from "@/components/LoadingMore"
import { useInfiniteList } from "@/hooks/useInfiniteList"
import { usePageData } from "@/hooks/usePageData"
import type { GalleryPublication } from "@/types/gallery"

// /video-photo-gallery: gallery publications (photos and videos); the next 12 load on scroll.
export default function VideoPhotoGalleryPage() {
  const { data, error } = usePageData(getGalleryPublications)

  if (error) {
    return <h2 className="mt-10 text-center text-xl">Не вдалося завантажити галерею</h2>
  }
  if (!data) return null

  return <Gallery initialPublications={data} />
}

function Gallery({ initialPublications }: { initialPublications: GalleryPublication[] }) {
  const { items: publications, sentinelRef, loadingMore } = useInfiniteList(initialPublications, loadMoreGalleryPublications, GALLERY_PAGE_SIZE)
  // Publication open full screen and the slide it was opened on.
  const [open, setOpen] = useState<{ publication: GalleryPublication; index: number } | null>(null)
  const close = useCallback(() => setOpen(null), [])

  if (publications.length === 0) {
    return <h2 className="mt-10 text-center text-xl">У галереї поки немає публікацій</h2>
  }

  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Галерея</h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {publications.map((publication) => (
          <GalleryCard
            key={publication.id}
            publication={publication}
            onOpenMedia={(index) => setOpen({ publication, index })}
          />
        ))}
      </div>
      <div ref={sentinelRef} aria-hidden="true" />
      {loadingMore && <LoadingMore />}

      {open && (
        <MediaLightbox media={open.publication.media} alt={open.publication.name} startIndex={open.index} onClose={close} />
      )}
    </>
  )
}

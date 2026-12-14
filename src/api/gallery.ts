import { API_URL } from "@/constants"
import type { GalleryMedia, GalleryPublication } from "@/types/gallery"
import api from "./client"

// The backend returns gallery publications 12 at a time (GALLERY_STEP in the internet-shop API).
export const GALLERY_PAGE_SIZE = 12

// Publication as GET /video-photo-gallery and /video-photo-gallery/load-more return it:
// only the first file (previewFile), not the whole list.
interface GalleryPublicationDto {
  id: number
  name: string
  theme: string
  description: string
  previewFile: string
  // true when previewFile is a video (.mp4 / .mov)
  previewFileVideo: boolean
  mimeType: string | null
}

// Publication as GET /video-photo-gallery/:id returns it, with all its files.
interface GalleryPublicationDetailsDto {
  name: string
  theme: string
  description: string
  files: { filename: string; type: "image" | "video" }[]
}

const galleryFileUrl = (fileName: string) => `${API_URL}gallery/${fileName}`

// The list endpoints return only the preview file, so the files of each publication are
// fetched from GET /video-photo-gallery/:id (in parallel). If that fails for a publication,
// its card shows just the preview.
async function withAllFiles(dtos: GalleryPublicationDto[]): Promise<GalleryPublication[]> {
  return Promise.all(dtos.map(async (dto) => {
    const preview: GalleryMedia = {
      url: galleryFileUrl(dto.previewFile),
      kind: dto.previewFileVideo ? "video" : "image",
    }
    let media = [preview]
    try {
      const { data } = await api.get<GalleryPublicationDetailsDto>(`/video-photo-gallery/${dto.id}`)
      if (data.files.length) {
        media = data.files.map((file) => ({ url: galleryFileUrl(file.filename), kind: file.type }))
      }
    } catch {
      // keep the preview only
    }
    return { id: dto.id, name: dto.name, theme: dto.theme, description: dto.description, media }
  }))
}

// GET /video-photo-gallery → first page of gallery publications (newest first) with all their files.
export async function getGalleryPublications(): Promise<GalleryPublication[]> {
  const { data } = await api.get<GalleryPublicationDto[]>("/video-photo-gallery")
  return withAllFiles(data)
}

// GET /video-photo-gallery/load-more?take=&skip= → next page, starting after `skip` publications.
export async function loadMoreGalleryPublications(skip: number): Promise<GalleryPublication[]> {
  const { data } = await api.get<GalleryPublicationDto[]>("/video-photo-gallery/load-more", {
    params: { take: GALLERY_PAGE_SIZE, skip },
  })
  return withAllFiles(data)
}

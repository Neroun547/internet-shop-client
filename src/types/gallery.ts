// Gallery publication as the UI uses it (gallery cards). Built by the mappers in src/api/gallery.ts.
export interface GalleryPublication {
  id: number
  name: string
  theme: string
  description: string
  // All photos and videos of the publication, in the order the backend returns them.
  // Never empty: falls back to the preview file when the files could not be loaded.
  media: GalleryMedia[]
}

export interface GalleryMedia {
  // Full file URL.
  url: string
  kind: "image" | "video"
}

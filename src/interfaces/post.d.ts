export interface PostAttributes {
  title: string
  description: string
  date: string
  author: string
  image: string
  imageAlt: string
  keywords?: string
}

export interface PostSummary extends PostAttributes {
  slug: string
}

export type PostBlock =
  | { type: 'html'; html: string }
  | { type: 'code'; code: string; lang: string }

export interface Post extends PostSummary {
  blocks: PostBlock[]
}

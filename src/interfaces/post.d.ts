export interface PostAttributes {
  title: string
  description: string
  date: string
  author: string
  image: string
  imageAlt: string
}

export interface PostSummary extends PostAttributes {
  slug: string
}

export interface Post extends PostSummary {
  html: string
}

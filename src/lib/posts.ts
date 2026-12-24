import { promises as fs } from 'fs'
import path from 'path'
import parseFrontMatter from 'front-matter'
import { marked } from 'marked'
import {
  Post,
  PostAttributes,
  PostBlock,
  PostSummary,
} from '@/interfaces/post'

const REQUIRED: Exclude<keyof PostAttributes, 'keywords'>[] = [
  'title',
  'description',
  'date',
  'author',
  'image',
  'imageAlt',
]

const toBlocks = (body: string): PostBlock[] => {
  const tokens = marked.lexer(body)
  const blocks: PostBlock[] = []
  let pending: typeof tokens[number][] = []

  const flush = () => {
    if (pending.length < 1) return
    const html = marked.parser(Object.assign(pending, { links: tokens.links }))
    if (html.trim()) blocks.push({ type: 'html', html })
    pending = []
  }

  tokens.forEach((token) => {
    if (token.type === 'code') {
      flush()
      blocks.push({ type: 'code', code: token.text, lang: token.lang || '' })
    } else {
      pending.push(token)
    }
  })
  flush()

  return blocks
}

const readPost = async (filename: string): Promise<Post> => {
  const postsDirectory = path.join(process.cwd(), 'posts')
  const filePath = path.join(postsDirectory, filename)
  const fileContents = await fs.readFile(filePath)
  const { attributes, body } = parseFrontMatter<PostAttributes>(
    fileContents.toString()
  )

  REQUIRED.forEach((key) => {
    if (typeof attributes[key] !== 'string' || !attributes[key].trim()) {
      throw new Error(`${filename}: front matter needs a ${key}`)
    }
  })
  if (Number.isNaN(Date.parse(attributes.date))) {
    throw new Error(`${filename}: date must be YYYY-MM-DD`)
  }

  return {
    slug: filename.replace(/\.md$/, ''),
    title: attributes.title,
    description: attributes.description,
    date: attributes.date,
    author: attributes.author,
    image: attributes.image,
    imageAlt: attributes.imageAlt,
    ...(attributes.keywords ? { keywords: attributes.keywords } : {}),
    blocks: toBlocks(body),
  }
}

export const getPosts = async (): Promise<Post[]> => {
  const postsDirectory = path.join(process.cwd(), 'posts')
  const filenames = await fs.readdir(postsDirectory)
  const posts = await Promise.all(
    filenames.filter((filename) => filename.endsWith('.md')).map(readPost)
  )

  return posts.sort(
    (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
  )
}

export const getPostSummaries = async (): Promise<PostSummary[]> => {
  const posts = await getPosts()

  return posts.map(({ blocks, ...summary }) => summary)
}

export const getPost = async (slug: string): Promise<Post | null> => {
  const posts = await getPosts()

  return posts.find((post) => post.slug === slug) || null
}

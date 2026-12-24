import React from 'react'
import Link from 'next/link'
import { PostSummary } from '@/interfaces/post'

const longDate = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
})

export const PostDate: React.FC<{ date: string }> = ({ date }) => (
  <time dateTime={date}>{longDate.format(new Date(date))}</time>
)

const PostList: React.FC<{ posts: PostSummary[] }> = ({ posts }) => {
  if (posts.length < 1) {
    return (
      <p className="py-8 font-light text-slate-800 dark:text-white">
        No articles yet.
      </p>
    )
  }
  return (
    <ul className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-700 dark:border-slate-700">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="group block py-8">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              <PostDate date={post.date} />
            </p>
            <h3 className="mt-2 text-2xl font-bold text-slate-700 underline-offset-4 group-hover:text-indigo-800 group-hover:underline dark:text-white dark:group-hover:text-indigo-200">
              {post.title}
            </h3>
            <p className="mt-2 font-light text-slate-800 dark:text-white">
              {post.description}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default PostList

import type { NextPage } from 'next'
import Head from 'next/head'
import PostList from '@/components/PostList'
import { PostSummary } from '@/interfaces/post'
import { getPostSummaries } from '@/lib/posts'
import { siteUrl, siteUrlFor } from '@/lib/site'

const TITLE = 'Blog - Sean Rogers on building software with AI agents'
const DESCRIPTION =
  'Articles by Sean Rogers on building software with AI agents, and what I learn along the way.'

const Blog: NextPage<{ posts: PostSummary[] }> = ({ posts }) => {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta
          name="keywords"
          content="Sean Rogers, blog, software engineering, AI agents, Claude"
        />
        <meta name="robots" content="index, follow" />
        <link rel="publisher" href={`${siteUrl}/`} />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href={siteUrlFor('/blog')} />
        <meta property="og:url" content={siteUrlFor('/blog')} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta
          property="og:image"
          content={siteUrlFor('/assets/aiavatar.jpg')}
        />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
      </Head>

      <div className="mx-auto w-10/12 max-w-3xl text-slate-800 dark:text-white">
        <h1 className="mb-4 text-5xl font-bold text-indigo-800 dark:text-white md:text-7xl">
          Blog
        </h1>
        <p className="mb-8 text-xl font-light">
          Building software with AI agents, and what I learn along the way.
        </p>
        <PostList posts={posts} />
      </div>
    </>
  )
}

export async function getStaticProps() {
  return {
    props: { posts: await getPostSummaries() },
  }
}

export default Blog

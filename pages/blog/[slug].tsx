import type { GetStaticPropsContext, NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import CodeBlock from '@/components/CodeBlock'
import { PostDate } from '@/components/PostList'
import { Post } from '@/interfaces/post'
import { getPost, getPosts } from '@/lib/posts'
import { siteUrl, siteUrlFor } from '@/lib/site'

const BlogPost: NextPage<{ post: Post }> = ({ post }) => {
  const fullTitle = `${post.title} - Sean Rogers`
  const title = fullTitle.length > 65 ? post.title : fullTitle
  const url = siteUrlFor(`/blog/${post.slug}`)
  const image = siteUrlFor(post.image)
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { '@type': 'Person', name: post.author, url: `${siteUrl}/` },
    publisher: { '@type': 'Person', name: post.author, url: `${siteUrl}/` },
    ...(post.keywords ? { keywords: post.keywords } : {}),
    image,
    mainEntityOfPage: url,
    url,
    inLanguage: 'en',
  }).replace(/</g, '\\u003c')

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={post.description} />
        <meta name="author" content={post.author} />
        {post.keywords ? (
          <meta name="keywords" content={post.keywords} />
        ) : null}
        <meta
          name="robots"
          content="index, follow, max-image-preview:large"
        />
        <link rel="publisher" href={`${siteUrl}/`} />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href={url} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
        <meta property="article:published_time" content={post.date} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:image" content={image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={post.imageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="twitter:domain" content="seanrogers.dev" />
        <meta property="twitter:url" content={url} />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content={image} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
      </Head>

      <article className="mx-auto w-10/12 max-w-3xl text-slate-800 dark:text-white">
        <header>
          <h1 className="text-4xl font-bold text-indigo-800 dark:text-white md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            {post.author} · <PostDate date={post.date} />
          </p>
        </header>
        <hr className="border-t-1 my-8 w-full border-solid border-slate-500" />
        <div className="prose max-w-none dark:prose-invert lg:prose-lg">
          {post.blocks.map((block, index) =>
            block.type === 'code' ? (
              <CodeBlock key={index} code={block.code} lang={block.lang} />
            ) : (
              <div
                key={index}
                dangerouslySetInnerHTML={{ __html: block.html }}
              />
            )
          )}
        </div>
        <hr className="border-t-1 my-8 w-full border-solid border-slate-500" />
        <Link
          href="/blog"
          className="font-bold text-indigo-800 hover:underline dark:text-indigo-200"
        >
          &larr; All articles
        </Link>
      </article>
    </>
  )
}

export async function getStaticPaths() {
  const posts = await getPosts()

  return {
    paths: posts.map((post) => ({ params: { slug: post.slug } })),
    fallback: false,
  }
}

export async function getStaticProps(context: GetStaticPropsContext) {
  const post = await getPost(String(context.params?.slug))

  if (!post) {
    return { notFound: true }
  }
  return {
    props: { post },
  }
}

export default BlogPost

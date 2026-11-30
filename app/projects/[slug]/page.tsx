import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import ProjectArticle from '@/components/projects/ProjectArticle'
import NoteMarkdown from '@/components/posts/NoteMarkdown'
import { Callout } from '@/components/ui/Callout'
import { CodePreview } from '@/components/ui/CodePreview'
import { articleProseClassName } from '@/components/ui/prose'
import { isAllowedLinkHref } from '@/lib/admin/post-schema'
import { getAllProjectSlugs, getProjectBySlug } from '@/lib/content'
import { mdxOptions } from '@/lib/mdx'
import { getPublishedDbPost, publishedDateOf, readingTimeOf } from '@/lib/posts'
import { toProjectCard } from '@/lib/project-cards'

const mdxComponents = {
  Callout,
  CodePreview,
}

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }))
}

type Props = {
  params: Promise<{ slug: string }>
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params

  let project
  try {
    project = getProjectBySlug(slug)
  } catch {
    // MDX にない slug は、管理画面から書いた記事（D1）を探す
    const post = await getPublishedDbPost('project', slug)
    if (!post) notFound()
    const link =
      post.linkHref && isAllowedLinkHref(post.linkHref)
        ? { label: post.linkLabel || 'サイトを見る', href: post.linkHref }
        : null
    return (
      <ProjectArticle
        card={toProjectCard({
          slug: post.slug,
          title: post.title,
          description: post.excerpt,
          tags: post.tags,
          icon: post.icon || undefined,
        })}
        date={publishedDateOf(post)}
        readingTime={readingTimeOf(post.bodyMd)}
        link={link}
      >
        <NoteMarkdown markdown={post.bodyMd} prose={articleProseClassName} />
      </ProjectArticle>
    )
  }

  const { frontmatter, content } = project
  return (
    <ProjectArticle
      card={toProjectCard({ slug, ...frontmatter })}
      date={frontmatter.date}
      readingTime={frontmatter.readingTime}
      link={frontmatter.link ?? null}
    >
      <div className={articleProseClassName}>
        <MDXRemote source={content} components={mdxComponents} options={mdxOptions} />
      </div>
    </ProjectArticle>
  )
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { buildMetadata, siteConfig } from '@/lib/metadata';
import { getAllPosts, getPostBySlug } from '@/lib/mdx';
import { Section } from '@/components/ui/Section';
import { Badge } from '@/components/ui/Badge';
import { JsonLd } from '@/components/layout/JsonLd';
import Link from 'next/link';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.description,
    openGraph: {
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      tags: post.tags,
    },
    alternates: { canonical: `${siteConfig.url}/blog/${post.slug}` },
  });
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    author: {
      '@type': 'Person',
      name: post.author,
      worksFor: { '@id': `${siteConfig.url}/#organization` },
    },
    publisher: { '@id': `${siteConfig.url}/#organization` },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    url: `${siteConfig.url}/blog/${post.slug}`,
    keywords: post.tags.join(', '),
    inLanguage: 'en-US',
  };

  return (
    <Section className="pt-32">
      <JsonLd data={articleSchema} />
      <div className="max-w-narrow mx-auto">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink transition-colors mb-8"
        >
          ← All posts
        </Link>

        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="brand">
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="text-display-md md:text-display-lg text-ink text-balance">
            {post.title}
          </h1>

          {post.description && (
            <p className="mt-4 text-lg text-ink-muted">{post.description}</p>
          )}

          <div className="mt-5 flex items-center gap-4 text-sm text-ink-subtle border-t border-border pt-5">
            <span>{post.author}</span>
            <span>·</span>
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </time>
            <span>·</span>
            <span>{post.readingTime}</span>
          </div>
        </header>

        {/* MDX content */}
        <article className="prose-dxf">
          <MDXRemote source={post.content} />
        </article>
      </div>
    </Section>
  );
}

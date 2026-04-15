import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/metadata';
import { getAllPosts } from '@/lib/mdx';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Badge } from '@/components/ui/Badge';

export const metadata: Metadata = buildMetadata({
  title: 'Blog — SAP BTP Insights',
  description:
    'Practical SAP BTP insights from the DXF team. Architecture patterns, integration tips, and AI on SAP.',
  alternates: { canonical: '/blog' },
});

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <Section className="pt-32 min-h-screen">
      <SectionHeader
        eyebrow="Blog"
        title="SAP BTP Insights"
        description="Practical content from the team actually building on BTP — no fluff, no generic SAP marketing."
        headingLevel={1}
      />

      {posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-ink-muted">First posts coming soon.</p>
          <p className="mt-1 text-sm text-ink-subtle">
            Add .mdx files to{' '}
            <code className="font-mono text-xs bg-surface-raised px-1.5 py-0.5 rounded">
              content/blog/
            </code>
          </p>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col p-6 bg-surface border border-border rounded-2xl hover:border-accent/40 hover:shadow-glow-sm transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-3">
                <time
                  dateTime={post.publishedAt}
                  className="text-xs text-ink-subtle"
                >
                  {new Date(post.publishedAt).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </time>
                <span className="text-ink-subtle">·</span>
                <span className="text-xs text-ink-subtle">{post.readingTime}</span>
              </div>

              <h2 className="text-base font-semibold text-ink group-hover:text-accent transition-colors text-pretty">
                {post.title}
              </h2>

              <p className="mt-2 text-sm text-ink-muted leading-relaxed flex-1">
                {post.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {post.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="muted">
                    {tag}
                  </Badge>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </Section>
  );
}

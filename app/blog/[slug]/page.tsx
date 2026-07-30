import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '@/lib/blog-data';
import { generateArticleSchema } from '@/lib/schema';
import { AdSenseSlot } from '@/components/ui/AdSenseSlot';
import { Clock, ArrowLeft, Share2, Tag, BookOpen, CheckCircle2 } from 'lucide-react';

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);
  if (!post) return { title: 'Post Not Found | SkyScenar' };

  return {
    title: `${post.title} | SkyScenar Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const articleSchema = generateArticleSchema({
    title: post.title,
    description: post.excerpt,
    image: post.coverImage,
    publishedAt: post.publishedAt,
    authorName: post.author.name,
    url: `https://skyscenar.com/blog/${post.slug}`,
  });

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-blue-600 dark:text-cyan-400 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Travel Blog</span>
        </Link>

        {/* Header Block */}
        <div className="space-y-4">
          <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-full uppercase">
            {post.category}
          </span>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            {post.excerpt}
          </p>

          {/* Author & Meta row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-b border-slate-200 dark:border-slate-800 py-4 text-xs text-slate-500">
            <div className="flex items-center space-x-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
                <Image src={post.author.avatar} alt={post.author.name} fill referrerPolicy="no-referrer" />
              </div>
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">{post.author.name}</span>
                <span className="text-[10px] text-slate-400">{post.author.role}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-500" /> {post.publishedAt} ({post.readTime})
              </span>
            </div>
          </div>
        </div>

        {/* Hero Cover Image */}
        <div className="relative h-80 sm:h-[420px] w-full rounded-3xl overflow-hidden shadow-2xl bg-slate-100 dark:bg-slate-800">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            referrerPolicy="no-referrer"
            className="object-cover"
          />
        </div>

        {/* AdSense Top Banner */}
        <AdSenseSlot position="top-banner" />

        {/* Article Body Content */}
        <div className="prose dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 text-base leading-relaxed space-y-6">
          <div className="p-5 bg-blue-50 dark:bg-slate-800/80 border border-blue-200 dark:border-slate-700 rounded-2xl text-sm leading-normal">
            <strong className="text-blue-900 dark:text-cyan-300 block mb-1">Key Takeaway for Smart Travelers:</strong>
            Use SkyScenar&apos;s live metasearch search engine to compare airline direct prices vs OTA discounts before booking. Set up fare alert triggers for optimal 54-day booking windows.
          </div>

          <div className="whitespace-pre-line leading-relaxed font-normal text-slate-700 dark:text-slate-300">
            {post.content}
          </div>
        </div>

        {/* In-Article Reserved Ad Space */}
        <AdSenseSlot position="between-posts" />

        {/* Tags */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2">
          <Tag className="w-4 h-4 text-slate-400 mr-1" />
          {post.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Related Guides Section */}
        {relatedPosts.length > 0 && (
          <div className="pt-10 border-t border-slate-200 dark:border-slate-800 space-y-6">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">Related Travel Guides</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blog/${rel.slug}`}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all p-4 space-y-2 block"
                >
                  <span className="text-[10px] font-bold text-blue-600 dark:text-cyan-400 uppercase">
                    {rel.category}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-2">
                    {rel.title}
                  </h4>
                  <span className="text-[10px] text-slate-400 block">{rel.publishedAt}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}

import fs from 'node:fs/promises';
import path from 'node:path';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import matter from 'gray-matter';
import ReactMarkdown from 'react-markdown';
import { blogPosts, profile } from '@/lib/data';
import '../blogs.css';

interface PageProps {
  params: { slug: string };
}

/** Pre-render one page per post so every slug is a real, linkable URL. */
export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

/** Gives each post its own browser-tab title and description. */
export function generateMetadata({ params }: PageProps): Metadata {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) return {};

  return {
    title: `${post.title} — ${profile.name}`,
    description: post.text,
  };
}

/** Reads /public/blogs/<slug>.md and splits front matter from the body. */
async function readPost(slug: string) {
  const file = path.join(process.cwd(), 'public', 'blogs', `${slug}.md`);

  try {
    const raw = await fs.readFile(file, 'utf8');
    const { content, data } = matter(raw);
    return { content, frontMatter: data as { author?: string; date?: string | Date } };
  } catch {
    return null;
  }
}

function formatDate(date: string | Date | undefined, fallback: string) {
  if (!date) return fallback;
  if (date instanceof Date) {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
  return date;
}

export default async function BlogDetails({ params }: PageProps) {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) notFound();

  const markdown = await readPost(post.slug);

  return (
    <article className="blog-details" data-page="blog-details">
      <header>
        <Link href="/blogs" className="blog-back-btn">
          <ion-icon name="arrow-back-outline"></ion-icon>
          Back to Blog
        </Link>
        <h1 className="h2 article-title">{post.title}</h1>
      </header>

      <figure className="blog-banner-box">
        <Image src={post.image} alt={post.title} width={800} height={400} priority />
      </figure>

      <div className="blog-meta">
        <p className="blog-category">{post.category}</p>
        <span className="dot"></span>
        <time dateTime={post.date}>{formatDate(markdown?.frontMatter.date, post.date)}</time>
        {markdown?.frontMatter.author && (
          <>
            <span className="dot"></span>
            <p className="blog-author">{markdown.frontMatter.author}</p>
          </>
        )}
      </div>

      <div className="blog-markdown">
        {markdown ? (
          <ReactMarkdown>{markdown.content}</ReactMarkdown>
        ) : (
          <p>This post doesn&rsquo;t have its markdown file yet.</p>
        )}
      </div>
    </article>
  );
}

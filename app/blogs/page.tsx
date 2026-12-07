import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/lib/data';
import './blogs.css';

export default function Blogs() {
  return (
    <article className="blog" data-page="blog">
      <header>
        <h1 className="h2 article-title">Blog</h1>
      </header>

      <ul className="blog-posts-list">
        {blogPosts.map((post) => (
          <li className="blog-post-item" key={post.slug}>
            <Link href={`/blogs/${post.slug}`}>
              <figure className="blog-banner-box">
                <Image src={post.image} alt={post.title} width={400} height={230} />
              </figure>
              <div className="blog-content">
                <div className="blog-meta">
                  <p className="blog-category">{post.category}</p>
                  <span className="dot"></span>
                  <time dateTime={post.date}>{post.date}</time>
                </div>
                <h2 className="h4 blog-item-title">{post.title}</h2>
                <p className="blog-text">{post.text}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}

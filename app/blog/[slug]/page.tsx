import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost } from "@/lib/blog";
import { RESERVEGO_URL, SITE_URL } from "@/lib/site";

// Static export: only the slugs listed below exist; anything else is a 404.
export const dynamicParams = false;

// shortcut: with no posts yet, one placeholder slug keeps `output: export` building (it 404s via notFound);
// remove the fallback once the first post exists — it is harmless either way.
export function generateStaticParams() {
  return blogPosts.length ? blogPosts.map(({ slug }) => ({ slug })) : [{ slug: "_none" }];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}/`;
  return {
    title: `${post.title} | Stories Brew Garden`,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: { type: "article", title: post.title, description: post.description, url, images: [{ url: post.image, alt: post.imageAlt }] },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();
  const others = blogPosts.filter((p) => p.slug !== post.slug);
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    image: `${SITE_URL}${post.image}`,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}/`,
    publisher: { "@id": `${SITE_URL}/#business` },
    keywords: post.keywords.join(", "),
  };

  return (
    <main id="main">
      <div className="hero">
        <div className="wrap">
          <p className="eyebrow rise">Stories Brew Garden Journal</p>
          <h1 className="display rise">{post.heroTitle}</h1>
          <p className="lede rise">{post.title}</p>
        </div>
      </div>
      <article>
        <section>
          <div className="wrap journal-post">
            <div className="shot">
              <img src={post.image} alt={post.imageAlt} width={1200} height={750} decoding="async" />
            </div>
            <p className="eyebrow">
              <time dateTime={post.datePublished}>
                {new Date(post.datePublished).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              </time>
            </p>
            {post.sections.map((s) => (
              <div key={s.heading}>
                <h2 className="pull">{s.heading}</h2>
                {s.paragraphs.map((t) => <p key={t}>{t}</p>)}
                {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
              </div>
            ))}
            <p className="btn-row"><a className="btn" href={RESERVEGO_URL} target="_blank" rel="noopener">Book a Table</a></p>
            {others.length > 0 && (
              <nav aria-label="More from the journal">
                <p className="eyebrow">More From the Journal</p>
                <ul>{others.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}/`}>{p.title}</Link></li>)}</ul>
              </nav>
            )}
          </div>
        </section>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </main>
  );
}

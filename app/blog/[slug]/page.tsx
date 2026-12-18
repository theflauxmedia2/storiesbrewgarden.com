import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogButtons, Linked } from "@/components/BlogBits";
import { blogPosts, formatDate, getBlogPost } from "@/lib/blog";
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
      <article>
        <header className="hero journal-hero">
          <div className="wrap">
            <p className="eyebrow rise"><Link href="/blog/">← Stories Brew Garden Blog</Link></p>
            <h1 className="journal-title rise">{post.title}</h1>
            <p className="eyebrow rise"><time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time></p>
          </div>
        </header>
        <div className="wrap">
          {/* heroTitle is only a short label on the photo; the H1 above is always the full title */}
          <div className="shot wide journal-photo">
            <img src={post.image} alt={post.imageAlt} width={1600} height={900} decoding="async" fetchPriority="high" />
            <span>{post.heroTitle}</span>
          </div>
        </div>
        <section>
          <div className="wrap journal-post">
            {post.sections.map((s) => (
              <div key={s.heading}>
                <h2>{s.heading}</h2>
                {s.paragraphs.map((t) => <p key={t}><Linked text={t} /></p>)}
                {s.list && <ul>{s.list.map((t) => <li key={t}><Linked text={t} /></li>)}</ul>}
                <BlogButtons buttons={s.buttons} />
              </div>
            ))}
            <p className="btn-row">
              <a className="btn" href={RESERVEGO_URL} target="_blank" rel="noopener">Book a Table</a>
              <Link className="btn line" href="/blog/">All blog posts</Link>
            </p>
            {others.length > 0 && (
              <nav aria-label="More from the blog" className="journal-more">
                <p className="eyebrow">More From the Blog</p>
                <ul>{others.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}/`}>{p.title}</Link></li>)}</ul>
              </nav>
            )}
          </div>
        </section>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </main>
  );
}

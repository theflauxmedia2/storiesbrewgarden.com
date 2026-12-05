import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts, formatDate } from "@/lib/blog";

const TITLE = "Blog | Stories Brew Garden, Yelahanka, Bengaluru";
const DESCRIPTION =
  "Notes from Stories Brew Garden, the rooftop bar & kitchen in Avalahalli, Yelahanka: food, crafted beers, events and evenings in North Bengaluru.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/blog/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/blog/" },
  // Until the first post is published the page is empty: keep it out of search results.
  ...(blogPosts.length ? {} : { robots: { index: false, follow: true } }),
};

export default function BlogPage() {
  return (
    <main id="main">
      <div className="hero">
        <div className="wrap">
          <h1 className="eyebrow rise">Blog: Stories Brew Garden, Yelahanka</h1>
          <p className="display rise">Stories From the Rooftop</p>
        </div>
      </div>
      <section>
        <div className="wrap">
          {blogPosts.length ? (
            <ul className="journal-list">
              {blogPosts.map((p) => (
                <li key={p.slug}>
                  <Link className="journal-card" href={`/blog/${p.slug}/`}>
                    <div className="shot wide">
                      <img src={p.image} alt={p.imageAlt} width={1600} height={900} loading="lazy" decoding="async" />
                    </div>
                    <p className="eyebrow"><time dateTime={p.datePublished}>{formatDate(p.datePublished)}</time></p>
                    <h2 className="pull">{p.title}</h2>
                    <p>{p.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="lede">New stories are on their way.</p>
          )}
        </div>
      </section>
    </main>
  );
}

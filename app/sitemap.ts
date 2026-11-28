import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { blogPosts } from "@/lib/blog";

export const dynamic = "force-static";

// Bump this when page content actually changes. A fresh timestamp on every
// build makes lastmod meaningless to crawlers.
const UPDATED = new Date("2026-10-07");

const ROUTES: { path: string; priority: number; image: string }[] = [
  { path: "/", priority: 1, image: "/photos/rooftop-dining-evening.webp" },
  { path: "/our-story/", priority: 0.6, image: "/photos/lounge.webp" },
  {
    path: "/food-and-drinks/",
    priority: 0.8,
    image: "/photos/rooftop-dining-wide.webp",
  },
  { path: "/crafted-beers/", priority: 0.8, image: "/photos/bar-counter.webp" },
  {
    path: "/rooftop-experience/",
    priority: 0.8,
    image: "/photos/rooftop-terrace-dusk.webp",
  },
  {
    path: "/events-and-celebrations/",
    priority: 0.7,
    image: "/photos/private-dining.webp",
  },
  { path: "/gallery/", priority: 0.5, image: "/photos/rooftop-city-view.webp" },
  {
    path: "/contact/",
    priority: 0.9,
    image: "/photos/rooftop-courtyard-night.webp",
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: UPDATED,
    changeFrequency: "monthly",
    priority: route.priority,
    images: [`${SITE_URL}${route.image}`],
  }));
  // Journal: listed only once a post exists (an empty /blog/ is noindex). Each post's own date is its lastmod.
  if (!blogPosts.length) return pages;
  return [
    ...pages,
    { url: `${SITE_URL}/blog/`, lastModified: new Date(blogPosts[0].datePublished), changeFrequency: "weekly", priority: 0.6 },
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}/`,
      lastModified: new Date(post.datePublished),
      changeFrequency: "yearly" as const,
      priority: 0.5,
      images: [`${SITE_URL}${post.image}`],
    })),
  ];
}

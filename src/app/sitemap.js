import { SITE_CONFIG } from "@/config/site-config";
import { TOOLS_REGISTRY } from "@/config/tools-registry";
import { BLOG_POSTS } from "@/config/blog-posts";

export default function sitemap() {
  const staticPages = [
    {
      url: SITE_CONFIG.url,
      lastModified: SITE_CONFIG.lastUpdated,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.url}/blog`,
      lastModified: SITE_CONFIG.lastUpdated,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_CONFIG.url}/about`,
      lastModified: SITE_CONFIG.lastUpdated,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_CONFIG.url}/contact`,
      lastModified: SITE_CONFIG.lastUpdated,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_CONFIG.url}/privacy-policy`,
      lastModified: SITE_CONFIG.lastUpdated,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE_CONFIG.url}/terms`,
      lastModified: SITE_CONFIG.lastUpdated,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  const toolPages = TOOLS_REGISTRY.map((tool) => ({
    url: `${SITE_CONFIG.url}/tools/${tool.slug}`,
    lastModified: tool.lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const blogPages = BLOG_POSTS.map((post) => ({
    url: `${SITE_CONFIG.url}/blog/${post.slug}`,
    lastModified: post.publishedAt,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticPages, ...toolPages, ...blogPages];
}
